<script lang="ts" setup>
import type { VxeTableGridOptions } from '#/adapter/vxe-table';

import { useVbenVxeGrid } from '#/adapter/vxe-table';

import { onlineList } from './api';
import { gridOptions, searchOptions } from './table.data';

// 表格接口参数配置
const proxyConfig = {
  query: async ({ page }: any, formValues: any) => {
    const { currentPage: currPage, pageSize } = page;
    return await onlineList({ currPage, pageSize, ...formValues });
  },
  /* querySuccess: ({ response }: { response: { list: AccountModel[] } }) => {
    onDetail(response.list[0] as AccountModel);
  }, */
};

// 表格接口
(gridOptions.proxyConfig as any).ajax = proxyConfig;

// 表格配置
const [Grid] = useVbenVxeGrid({
  formOptions: searchOptions,
  gridOptions: gridOptions as VxeTableGridOptions<any>,
});
</script>

<template>
  <Grid table-title="详情列表" class="ml-2" />
</template>
