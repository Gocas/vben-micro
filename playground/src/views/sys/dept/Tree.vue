<script lang="ts" name="DeptTree" setup>
import type { TreeNode } from '#sys/_api';

import { nextTick, onMounted, reactive, ref, unref, watch } from 'vue';

import { getDeptList } from '#sys/_api';
import { InputSearch, Tree } from 'ant-design-vue';
import { cloneDeep, isEqual, unionWith, uniq } from 'lodash-es';

const emits = defineEmits(['select']);
// 数据
const treeData = reactive<any[]>([]);
let flattenTreeData: TreeNode[] = [];

// 获取部门数据
const fetch = async () => {
  // 获取部门数据
  const deepTree = await getDeptList();
  if (!deepTree) return;
  // 渲染用
  treeData.length = 0;
  if (Array.isArray(deepTree)) {
    deepTree.forEach((el) => treeData.push(el));
  } else {
    treeData.push(deepTree);
  }
  // 扁平化数据
  flattenTreeData.length = 0;
  flattenTreeData = flattenData(cloneDeep(unref(treeData)));
};

// 扁平化数据
function flattenData(data: TreeNode[], path: any[] = []): TreeNode[] {
  let result: TreeNode[] = [];
  if (data.length === 0) return [];
  // 遍历每个节点
  data.forEach((currentNode: TreeNode) => {
    // 当前节点的父路径
    const currentPath = unionWith(path, currentNode.id, isEqual);

    // 将当前节点及其父路径存入结果
    result.push({
      ...currentNode, // 当前节点的所有属性
      ancestors: currentPath, // 记录祖先路径
    });

    // 如果当前节点有子节点，递归扁平化子节点
    // 合并子节点结果
    if (currentNode.children) {
      result = unionWith(
        result,
        flattenData(currentNode.children, currentPath),
        isEqual,
      );
    }
  });

  return result; // 返回扁平化后的数组
}

function findNode(
  data: TreeNode[],
  [label, value]: ['label' | 'pinyin', string],
): { findIds: string[]; findPIds: string[] } {
  let findIds: string[] = [];
  let findPIds: string[] = [];

  data.forEach((el) => {
    if (el[label] && el[label].includes(value)) {
      findIds.push(el.id);
      findPIds = unionWith(findPIds, el.ancestors || [], isEqual);
    }
    if (el.children) {
      const { findIds: childFindIds, findPIds: childFindPIds } = findNode(
        el.children,
        [label, value],
      );
      findIds = unionWith(findIds, childFindIds, isEqual);
      findPIds = unionWith(findPIds, childFindPIds, isEqual);
    }
  });

  return { findIds, findPIds }; // 返回所有匹配的节点
}
const searchValue = ref('');
const expandedKeys = reactive<{ id: string[]; pId: string[] }>({
  id: [],
  pId: ['1'],
});
const autoExpandParent = ref<boolean>(false);
const searchTree = (value: string) => {
  if (value === '') return;
  expandedKeys.pId = ['1'];
  const { findIds, findPIds } = findNode(flattenTreeData, ['label', value]);
  expandedKeys.pId = uniq(findPIds);
  expandedKeys.id = uniq(findIds);
  autoExpandParent.value = true;
};
const onExpand = (keys: any[]) => {
  expandedKeys.pId = keys;
  autoExpandParent.value = false;
};
watch(searchValue, (value) => {
  if (value === '') {
    expandedKeys.id = [];
  } else {
    searchTree(value);
  }
});

const selectedKeys = ref<string[]>([]);
const handleSelect = (_selectedKeys: any[], { selectedNodes }: any) => {
  selectedKeys.value = _selectedKeys;
  emits('select', selectedNodes[0] || {});
};

onMounted(() => {
  nextTick(() => fetch());
});
defineExpose({ fetch });
</script>
<template>
  <div class="h-1/1 bg-card dept-tree">
    <InputSearch
      v-model:value="searchValue"
      style="margin-bottom: 8px"
      allow-clear
      placeholder="搜索"
      @search="searchTree"
    />
    <Tree
      :tree-data="treeData"
      block-node
      show-line
      auto-expand-parent
      :selected-keys="selectedKeys"
      :expanded-keys="expandedKeys.pId"
      @expand="onExpand"
      :field-names="{ title: 'label', key: 'id' }"
      @select="handleSelect"
    >
      <template #title="{ label, id, disabled }">
        <span v-if="expandedKeys.id.includes(id)" class="w-1/1">
          {{ label.substring(0, label.indexOf(searchValue)) }}
          <span class="w-1/1" style="color: #f50">{{ searchValue }}</span>
          {{ label.substring(label.indexOf(searchValue) + searchValue.length) }}
        </span>
        <span v-else class="w-1/1" :class="[disabled ? 'leaf' : '']">
          {{ label }}
        </span>
      </template>
    </Tree>
  </div>
</template>

<style lang="less" scoped>
.dept-tree {
  height: 100%;
}
// 叶子节点样式
.leaf {
  color: rgb(47, 46, 46);
}
.leaf,
.leaf[data-theme='custom'],
.leaf[data-theme='default'] {
  color: rgb(186, 180, 180);
}
</style>
