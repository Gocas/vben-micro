<script lang="ts" setup>
import type { RolePageModel } from '#sys/_api';

import type {
  OnActionClickParams,
  VxeTableGridOptions,
} from '#/adapter/vxe-table';

import { onMounted } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { deleteRole, rolePage } from '#sys/_api';
import { Button } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';

import AssigningUser from './AssigningUser.vue';
import Form from './Form.vue';
import { gridOptions, searchOptions, useColumns } from './table.data';

// 表格列
gridOptions.columns = useColumns(onActionClick);

// 表格接口
(gridOptions.proxyConfig as any).ajax = {
  query: async ({ page }: any, formValues: any) => {
    const { currentPage: currPage, pageSize } = page;
    return await rolePage({ currPage, pageSize, ...formValues });
  },
};

// 表格
const [Grid, gridApi] = useVbenVxeGrid({
  formOptions: searchOptions,
  gridOptions: gridOptions as VxeTableGridOptions<any>,
});

// 新增编辑弹窗
const [InfoDrawer, formDrawerApi] = useVbenDrawer({
  class: '',
  connectedComponent: Form,
  destroyOnClose: true,
  placement: 'right',
  zIndex: 199,
});
function modalCallBack() {
  gridApi.reload();
}

// 新增
function onCreate() {
  formDrawerApi.setState({ title: '新增角色' }).setData({}).open();
}
// 删除
async function onDelete(row: RolePageModel) {
  await deleteRole(row.id);
  modalCallBack();
}
// 编辑
function onEdit(row: RolePageModel) {
  formDrawerApi
    .setState({ title: `编辑角色：${row.roleName}` })
    .setData(row)
    .open();
}

onMounted(() => {
  // onCreate();
});

const [AssigningDrawer, assigningDrawerApi] = useVbenDrawer({
  class: '',
  connectedComponent: AssigningUser,
  destroyOnClose: true,
  placement: 'right',
  zIndex: 199,
});
// 分配权限
function onAllocation(row: RolePageModel) {
  assigningDrawerApi
    .setState({ title: `角色分配: ${row.roleName}` })
    .setData(row)
    .open();
}

// 操作列点击判断
function onActionClick(e: OnActionClickParams<RolePageModel>) {
  switch (e.code) {
    case 'allocation': {
      onAllocation(e.row);
      break;
    }
    case 'delete': {
      onDelete(e.row);
      break;
    }
    case 'edit': {
      onEdit(e.row);
      break;
    }
  }
}
</script>

<template>
  <Grid table-title="角色列表" class="ml-2">
    <template #toolbar-tools>
      <Button type="primary" @click="onCreate">新增</Button>
    </template>
  </Grid>
  <InfoDrawer append-to-main class="!w-3/5" @success="modalCallBack()" />
  <AssigningDrawer append-to-main class="!w-4/5" @success="modalCallBack()" />
</template>
