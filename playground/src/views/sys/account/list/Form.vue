<script lang="ts" setup>
import type { AccountModel } from '#sys/_api';
import type { DataNode } from 'ant-design-vue/es/tree';

import type { Recordable } from '@vben/types';

import { ref } from 'vue';

import { useVbenDrawer, VbenTree } from '@vben/common-ui';
import { IconifyIcon } from '@vben/icons';

import { addAccount, editAccount, getAccountInfo } from '#sys/_api';
import { notification, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { $t } from '#/locales';

import { useFormSchema } from './form.data';

const emits = defineEmits(['success']);

const [Form, formApi] = useVbenForm({
  commonConfig: {
    colon: true,
    componentProps: { class: 'w-full ' },
    labelWidth: 80,
  },
  handleSubmit: onSubmit,
  schema: useFormSchema(),
  showDefaultActions: false,
  wrapperClass: 'grid-cols-1 md:grid-cols-2',
});

const permissions = ref<DataNode[]>([]);
const loadingPermissions = ref(false);

const [Drawer, drawerApi] = useVbenDrawer({
  // 提交
  async onConfirm() {
    await formApi.validateAndSubmitForm();
  },
  async onOpenChange(isOpen) {
    try {
      if (isOpen) {
        const data = drawerApi.getData<AccountModel>();
        formApi.resetForm();
        // 是否需要渲染接口数据
        if (data.userId) {
          const result = await getAccountInfo(data.userId);
          result.roleIds = result.roleIds
            ? result.roleIds.split(',').map(Number)
            : undefined;
          formApi.setValues(result);
        } else {
          formApi.setValues(data);
        }
      }
    } catch (error) {
      console.error('error:::', error);
    }
  },
});
async function onSubmit(values: Record<string, any>) {
  try {
    const { realName, roleIds, userId, username } = values;
    values.roleIds = roleIds.join(',');
    const addOrEdit = userId ? editAccount : addAccount;
    drawerApi.lock();
    addOrEdit(values).then((res) => {
      notification.success({
        description: `${userId ? '编辑' : '新增'}： ${realName}(${username}) 完成`,
        key: 'is-account-submitting',
        message: `${userId ? '编辑成功' : '新增成功'}`,
      });
      emits('success', { id: userId ?? res.userId });
      drawerApi.close();
    });
  } catch (error) {
    throw new Error(`${error}`);
  } finally {
    drawerApi.unlock();
  }
}
function getNodeClass(node: Recordable<any>) {
  const classes: string[] = [];
  if (node.value?.type === 'button') {
    classes.push('inline-flex');
    if (node.index % 3 >= 1) {
      classes.push('!pl-0');
    }
  }

  return classes.join(' ');
}
</script>
<template>
  <Drawer>
    <Form>
      <template #permissions="slotProps">
        <Spin :spinning="loadingPermissions">
          <VbenTree
            :tree-data="permissions"
            multiple
            bordered
            :default-expanded-level="2"
            :get-node-class="getNodeClass"
            v-bind="slotProps"
            value-field="id"
            label-field="meta.title"
            icon-field="meta.icon"
          >
            <template #node="{ value }">
              <IconifyIcon v-if="value.meta.icon" :icon="value.meta.icon" />
              {{ $t(value.meta.title) }}
            </template>
          </VbenTree>
        </Spin>
      </template>
    </Form>
  </Drawer>
</template>
<style lang="less" scoped>
:deep(.ant-tree-title) {
  .tree-actions {
    display: none;
    margin-left: 20px;
  }
}

:deep(.ant-tree-title:hover) {
  .tree-actions {
    display: flex;
    flex: auto;
    justify-content: flex-end;
    margin-left: 20px;
  }
}
</style>
./form.data
