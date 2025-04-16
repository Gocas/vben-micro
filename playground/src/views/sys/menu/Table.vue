<script lang="ts" name="" setup>
import type { SystemMenu } from '#sys/_api';

import type { OnActionClickParams } from '#/adapter/vxe-table';

import { Page, useVbenDrawer } from '@vben/common-ui';
import { IconifyIcon } from '@vben/icons';

import { MenuBadge } from '@vben-core/menu-ui';

import { deleteMenu, tableTree } from '#sys/_api';
import { Button, notification } from 'ant-design-vue';
import { cloneDeep } from 'lodash-es';

import { useVbenVxeGrid } from '#/adapter/vxe-table';

import Form from './Form.vue';
import { gridOptions, useColumns } from './table.data';

const [FormDrawer, formDrawerApi] = useVbenDrawer({
  connectedComponent: Form,
  destroyOnClose: true,
});

// 新增
function onCreate(row: SystemMenu) {
  formDrawerApi.setState({ title: '新增菜单' }).setData({ pid: row.id }).open();
}

// 编辑
function onEdit(row: SystemMenu) {
  formDrawerApi
    .setState({ title: `编辑 ${row?.meta?.title}(${row.name}) 菜单` })
    .setData(row)
    .open();
}
// 复制
function onCopy(row: SystemMenu) {
  const data = cloneDeep(row);
  delete data.children;
  delete data.id;
  const { meta } = data;
  delete data.meta;
  formDrawerApi
    .setState({ title: '新增菜单' })
    .setData({ ...data, ...meta })
    .open();
}
// 删除
function onDelete(row: SystemMenu) {
  deleteMenu(row.id).then(() => {
    notification.success({
      description: `删除： ${row?.meta?.title}(${row.name}) 完成`,
      key: 'is-account-submitting',
      message: `${'删除成功'}`,
    });
    onRefresh();
  });
}
function onRefresh() {
  gridApi.query();
}
// 操作列点击判断
function onActionClick({ code, row }: OnActionClickParams<SystemMenu>) {
  switch (code) {
    case 'append': {
      onCreate(row);
      break;
    }
    case 'copy': {
      onCopy(row);
      break;
    }
    case 'delete': {
      onDelete(row);
      break;
    }
    case 'edit': {
      onEdit(row);
      break;
    }
  }
}
// 表格配置
gridOptions.columns = useColumns(onActionClick);
// 表格接口参数配置
(gridOptions.proxyConfig as any).ajax = {
  query: async () => await tableTree(),
  // querySuccess: ({ response }) => {
  //   // console.log('response::: ', response);
  //   // onEdit(response[0]);
  // },
};
const [Grid, gridApi] = useVbenVxeGrid({ gridOptions });
</script>

<template>
  <Page auto-content-height>
    <Grid>
      <template #toolbar-tools>
        <Button type="primary" @click="onCreate"> 新增 </Button>
      </template>
      <!-- 自定义标题列 -->
      <template #title="{ row }">
        <div class="flex w-full items-center gap-1">
          <div class="size-5 flex-shrink-0">
            <IconifyIcon
              v-if="row.type === 'button'"
              icon="carbon:security"
              class="size-full"
            />
            <IconifyIcon
              v-else-if="row.meta?.icon"
              :icon="row.meta?.icon || 'carbon:circle-dash'"
              class="size-full"
            />
          </div>
          <span class="flex-auto">{{ $t(row.meta?.title) }}</span>
          <div class="items-center justify-end"></div>
        </div>
        <MenuBadge
          v-if="row.meta?.badgeType"
          class="menu-badge"
          :badge="row.meta.badge"
          :badge-type="row.meta.badgeType"
          :badge-variants="row.meta.badgeVariants"
        />
      </template>
    </Grid>
    <FormDrawer append-to-main class="!w-5/7" @success="onRefresh" />
  </Page>
</template>

<style lang="less" scoped></style>
