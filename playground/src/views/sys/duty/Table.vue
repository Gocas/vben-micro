<script lang="ts" setup>
import type { DutyItem } from '#sys/_api';

import { h } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';
import { DeleteOutlined, FormOutlined } from '@vben/icons';

import { deleteDuty, dutyPage } from '#sys/_api';
import { Button, Flex, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';

import Form from './Form.vue';
import { gridOptions } from './table.data';

// 表格接口参数配置
const proxyConfig = {
  query: async ({ page }: any) => {
    const { currentPage: currPage, pageSize } = page;
    return await dutyPage({ currPage, pageSize });
  },
};
// 表格配置
if (gridOptions.proxyConfig) gridOptions.proxyConfig.ajax = proxyConfig;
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
function openFormModal(values: DutyItem | null = null) {
  formDrawerApi
    .setState({
      title: `${values?.id ? '编辑职务：' : '新增职务'}${values?.dName || ''}`,
    })
    .setData({ values })
    .open();
}

// 表单弹窗回调
function modalCallBack(_res?: any) {
  gridApi.query();
}
// 删除
async function del(row: DutyItem) {
  deleteDuty([row.id]).then(() => {
    message.success({
      content: `职务 ${row.dName} :删除成功`,
      duration: 2,
      key: 'is-form-submitting',
    });
    modalCallBack();
  });
}
</script>
<template>
  <Grid table-title="职务列表" class="ml-2">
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
./components/Form.vue
