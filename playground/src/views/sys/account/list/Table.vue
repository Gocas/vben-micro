<script lang="ts" setup>
import type { AccountModel } from '#sys/_api';

import type {
  OnActionClickParams,
  VxeTableGridOptions,
} from '#/adapter/vxe-table';

import { watch } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { accountList } from '#sys/_api';
import { Button, message } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteRole } from '#/api';
import { $t } from '#/locales';

import Detail from './Detail.vue';
import Form from './Form.vue';
import { gridOptions, searchOptions, useColumns } from './table.data';
// 参数
type PropsType = { selectedTree: { id?: number | string; name?: string } };
// 分页表格参数 右侧树选中数据
const props = withDefaults(defineProps<PropsType>(), {
  selectedTree: () => ({ id: '', name: '' }),
});
const emits = defineEmits(['success']);
watch(
  () => props,
  () => gridApi.reload(),
  { deep: true },
);

const [InfoDrawer, formDrawerApi] = useVbenDrawer({
  class: '',
  connectedComponent: Form,
  destroyOnClose: true,
  placement: 'right',
  zIndex: 199,
});
// 新增
function onCreate() {
  formDrawerApi
    .setState({ title: '新增账号' })
    .setData({
      officeId: props.selectedTree.id,
      officeName: props.selectedTree.name,
    })
    .open();
}

// 删除
function onDelete(row: AccountModel) {
  const hideLoading = message.loading({
    content: $t('ui.actionMessage.deleting', [row.name]),
    duration: 0,
    key: 'action_process_msg',
  });
  deleteRole(row.id)
    .then(() => {
      message.success({
        content: $t('ui.actionMessage.deleteSuccess', [row.name]),
        key: 'action_process_msg',
      });
      onRefresh();
    })
    .catch(() => {
      hideLoading();
    });
}

// 编辑
function onEdit(row: AccountModel) {
  const { realName, username } = row;
  formDrawerApi
    .setState({ title: `修改账号：${realName}(${username})` })
    .setData(row)
    .open();
}

const [DetailDrawer, detailDrawerApi] = useVbenDrawer({
  class: '',
  connectedComponent: Detail,
  destroyOnClose: true,
  placement: 'right',
  showCancelButton: false,
  showConfirmButton: false,
  zIndex: 199,
});

// 详情
function onDetail(row: AccountModel) {
  detailDrawerApi
    .setState({ title: `详情：${row.realName}(${row.username})` })
    .setData(row)
    .open();
}

// 操作列点击判断
function onActionClick(e: OnActionClickParams<AccountModel>) {
  switch (e.code) {
    case 'delete': {
      onDelete(e.row);
      break;
    }
    case 'detail': {
      onDetail(e.row);
      break;
    }
    case 'edit': {
      onEdit(e.row);
      break;
    }
  }
}
// 表格接口参数配置
const proxyConfig = {
  query: async ({ page }: any, formValues: any) => {
    const { currentPage: currPage, pageSize } = page;
    const { id } = props.selectedTree;
    return await accountList({
      currPage,
      officeid: id || '',
      pageSize,
      ...formValues,
    });
  },
  /* querySuccess: ({ response }: { response: { list: AccountModel[] } }) => {
    onDetail(response.list[0] as AccountModel);
  }, */
};

// 表格配置
gridOptions.columns = useColumns(onActionClick);

// 表格接口
(gridOptions.proxyConfig as any).ajax = proxyConfig;

// 表格
const [Grid, gridApi] = useVbenVxeGrid({
  formOptions: searchOptions,
  gridOptions: gridOptions as VxeTableGridOptions<AccountModel>,
});

// 刷新
function onRefresh() {
  gridApi.query();
}

// 表单回调
function modalCallBack(_res?: any) {
  gridApi.query();
  emits('success');
}
</script>

<template>
  <Grid table-title="详情列表" class="ml-2">
    <template #toolbar-tools>
      <Button type="primary" @click="onCreate">新增</Button>
    </template>
  </Grid>
  <InfoDrawer append-to-main class="!w-3/5" @success="modalCallBack()" />
  <DetailDrawer append-to-main class="!w-3/5" />
</template>
