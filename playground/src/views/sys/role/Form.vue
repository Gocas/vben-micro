<script lang="ts" setup>
import type { RoleInfoModel, RolePageModel } from '#sys/_api';
import type { DataNode } from 'ant-design-vue/es/tree';

import type { Recordable } from '@vben/types';

import { ref } from 'vue';

import { useVbenDrawer, VbenTree } from '@vben/common-ui';
import { IconifyIcon } from '@vben/icons';

import { addRole, editRole, menuTree, roleInfo } from '#sys/_api';
import { notification, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { $t } from '#/locales';

import { useFormSchema } from './form.data';

const emits = defineEmits(['success']);

const [Form, formApi] = useVbenForm({
  commonConfig: {
    colon: true,
    componentProps: { class: 'w-full ' },
    labelWidth: 120,
  },
  schema: useFormSchema(),
  showDefaultActions: false,
  wrapperClass: 'grid-cols-1 md:grid-cols-2',
});

const permissions = ref<DataNode[]>([]);
const loadingPermissions = ref(false);

const [Drawer, drawerApi] = useVbenDrawer({
  // 提交
  async onConfirm() {
    try {
      const { valid } = await formApi.validate();
      if (!valid) return;
      const values = (await formApi.getValues()) as RoleInfoModel;
      values.permission = values.permission.join(',');
      const { id, roleName } = values;
      const addOrEdit = id ? editRole : addRole;
      drawerApi.lock();
      addOrEdit(values).then(() => {
        notification.success({
          description: `${id ? '编辑' : '新增'}角色： ${roleName} 完成`,
          key: 'is-role-submitting',
          message: `${id ? '编辑成功' : '新增成功'}`,
        });
        emits('success');
        drawerApi.close();
      });
    } catch (error) {
      throw new Error(`${error}`);
    } finally {
      drawerApi.unlock();
    }
  },
  // 打开
  async onOpenChange(isOpen) {
    if (isOpen) {
      const { id } = drawerApi.getData<RolePageModel>();
      formApi.resetForm();
      if (id) {
        const res = await roleInfo(id);
        res.permission = res.permission.split(',');
        formApi.setValues(res);
      }

      if (permissions.value.length === 0) {
        loadPermissions();
      }
    }
  },
});

// 获取菜单列表
async function loadPermissions() {
  loadingPermissions.value = true;
  try {
    const res = await menuTree();
    permissions.value = res[0]?.children as unknown as DataNode[];
  } finally {
    loadingPermissions.value = false;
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
      <template #permission="slotProps">
        <Spin :spinning="loadingPermissions">
          <VbenTree
            :tree-data="permissions"
            multiple
            bordered
            :default-expanded-level="2"
            :get-node-class="getNodeClass"
            v-bind="slotProps"
            value-field="id"
            label-field="label"
            icon-field="icon"
          >
            <template #node="{ value }">
              <IconifyIcon v-if="value.icon" :icon="value.icon" />
              {{ $t(value.label) }}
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
