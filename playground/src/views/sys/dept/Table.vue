<script lang="ts" setup>
import type { DeptItemInfo } from '#sys/_api';

import { h, watch } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';
import { DeleteOutlined, FormOutlined } from '@vben/icons';

import { deleteDept, deptPage } from '#sys/_api';
import { Button, Flex, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';

import Form from './Form.vue';
import { columns, gridOptions } from './table.data';

// 参数
type PropsType = { selectedTree: { name?: string; pid?: number | string } };
// 分页表格参数 右侧树选中数据
const props = withDefaults(defineProps<PropsType>(), {
  selectedTree: () => ({ name: '', pid: '' }),
});
const emits = defineEmits(['success']);
watch(
  () => props,
  () => gridApi.reload(),
  { deep: true },
);

// 表格配置
gridOptions.columns = columns;
// 表格接口参数配置
(gridOptions.proxyConfig as any).ajax = {
  query: async ({ page }: any) => {
    const { currentPage: currPage, pageSize } = page;
    const { pid } = props.selectedTree;
    return await deptPage({ currPage, pageSize, pid: pid || '' });
  },
  // querySuccess: ({ response }: { response: { list: DeptItemInfo[] } }) => {
  //   // openFormModal(response.list[4] as DeptItemInfo);
  // },
};
const [Grid, gridApi] = useVbenVxeGrid({ gridOptions });
// 表单弹窗
const [InfoDrawer, formDrawerApi] = useVbenDrawer({
  class: '',
  connectedComponent: Form,
  destroyOnClose: true,
  placement: 'right',
  zIndex: 199,
});
// 打开表单弹窗
function openFormModal(values: DeptItemInfo | null = null) {
  formDrawerApi
    .setState({
      title: `${values?.id ? '编辑部门：' : '新增部门'}${values?.oname || ''}`,
    })
    .setData({ values: values || { pId: props.selectedTree.pid } })
    .open();
}

// 表单弹窗回调
function modalCallBack(_res?: any) {
  gridApi.query();
  emits('success');
}
// 删除
async function del(row: DeptItemInfo) {
  deleteDept(row.id as string).then(() => {
    message.success({
      content: `${row.oname}:删除成功`,
      duration: 2,
      key: 'is-form-submitting',
    });
    modalCallBack();
  });
}
</script>

<template>
  <Grid table-title="详情列表" class="ml-2">
    <template #toolbar-tools>
      <Button class="mr-2" type="primary" @click="openFormModal(null)">
        新增
      </Button>
    </template>
    <template #action="{ row }">
      <Flex justify="space-around" align="center">
        <Button
          type="link"
          size="large"
          :icon="h(FormOutlined)"
          @click="openFormModal(row)"
        />
        <Popconfirm
          placement="topRight"
          title="确定删除吗?"
          ok-text="确定"
          cancel-text="取消"
          @confirm="() => del(row)"
        >
          <Button type="link" danger size="large" :icon="h(DeleteOutlined)" />
        </Popconfirm>
      </Flex>
    </template>
  </Grid>
  <InfoDrawer append-to-main class="!w-3/5" @success="modalCallBack()" />
</template>
