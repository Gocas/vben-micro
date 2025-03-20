<script lang="ts" name="OnlineAccountList" setup>
import { Page } from '@vben/common-ui';

import DutyTable from './Table.vue';
</script>
<template>
  <Page auto-content-height>
    <DutyTable />
  </Page>
</template>

<style lang="less" scoped>
.dept-tree {
  height: 100%;
}
</style>
