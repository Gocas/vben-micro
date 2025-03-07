<script lang="ts" name="DeptManagement" setup>
import { nextTick, reactive, ref } from 'vue';

import { ColPage } from '@vben/common-ui';

import DeptTable from './components/DeptTable.vue';
import DeptTree from './components/DeptTree.vue';

const props = reactive({
  leftCollapsedWidth: 5,
  leftCollapsible: false /* 左侧可折叠 */,
  leftMaxWidth: 30 /* 左侧最大宽度百分比 */,
  leftMinWidth: 15 /* 左侧最小宽度百分比 */,
  leftWidth: 20,
  resizable: true /* 可拖动调整宽度 */,
  rightWidth: 80,
  splitHandle: true /* 显示拖动手柄 */,
  splitLine: true /* 显示拖动分隔线 */,
});
// 组织树选择 触发右侧表格查询
const selectedTree = reactive({ name: '', pid: '' });
function handleSelect({ id = '', label = '' }) {
  selectedTree.name = label;
  selectedTree.pid = id;
}
const deptTreeModalRef = ref(null);
async function tableCallBack() {
  nextTick(() => {
    (deptTreeModalRef.value as any).fetch();
  });
}
</script>

<template>
  <ColPage auto-content-height description="" v-bind="props">
    <template #left>
      <DeptTree
        class="dept-tree bg-card mr-2 p-2"
        @select="handleSelect"
        ref="deptTreeModalRef"
      />
    </template>
    <DeptTable :selected-tree="selectedTree" @success="tableCallBack()" />
  </ColPage>
</template>

<style lang="less" scoped>
.dept-tree {
  height: 100%;
}
</style>
