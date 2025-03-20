<script lang="ts" name="" setup>
import type { DeptItemInfo } from '#sys/_api';

import { useVbenDrawer } from '@vben/common-ui';

import { addDept, editDept, getDeptInfo } from '#sys/_api';
import { notification } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';

import { formSchema } from './form.data';

const emits = defineEmits(['success']);
const [Form, formApi] = useVbenForm({
  // 所有表单项共用，可单独在表单内覆盖
  commonConfig: {
    colon: true,
    componentProps: {
      class: 'w-full ',
    },
    // 所有表单项共用，可单独在表单内覆盖
    labelWidth: 80,
  },
  handleSubmit: onSubmit,
  schema: formSchema,
  showDefaultActions: false,
  wrapperClass: 'grid-cols-1 md:grid-cols-2',
});
const [Drawer, drawerApi] = useVbenDrawer({
  onCancel() {
    drawerApi.close();
  },
  // 提交表单
  onConfirm: async () => {
    await formApi.validateAndSubmitForm();
    // drawerApi.close();
  },
  async onOpenChange(isOpen: boolean) {
    if (isOpen) {
      const { values } = drawerApi.getData<Record<string, any>>();
      if (values.id) {
        // 编辑
        const data = await getDeptInfo(values.id);
        if (data) formApi.setValues(data);
      } else if (values.pId) {
        // 新增
        formApi.setValues({ pId: values.pId });
      } else {
        // 重置
        formApi.resetForm();
      }
    }
  },
  title: '部门信息',
});

function onSubmit(values: Record<string, any>) {
  try {
    const { id, oName, oTypeName } = values;
    // 编辑 ? 新增
    const addOrEdit = id ? editDept : addDept;
    drawerApi.lock();
    addOrEdit(values as DeptItemInfo)
      .then((res) => {
        notification.success({
          description: `${id ? '编辑' : '新增'}： ${oTypeName} -> ${oName} 完成`,
          key: 'is-dept-submitting',
          message: `${id ? '编辑成功' : '新增成功'}`,
        });
        emits('success', { id: id ?? res.id });
        drawerApi.close();
      })
      .catch((error) => {
        notification.error({
          description: `${error}`,
          key: 'is-dept-submitting',
          message: `操作失败`,
        });
      });
  } catch (error) {
    console.error('error:::', error);
  } finally {
    drawerApi.lock(false);
  }
}
</script>

<template>
  <Drawer>
    <Form />
  </Drawer>
</template>
