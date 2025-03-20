<script lang="ts" name="" setup>
import type { AccountModel } from '#sys/_api';

import { reactive } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { getAccountInfo } from '#sys/_api';
import { Descriptions } from 'ant-design-vue';

import { columns } from './detail.data';

const detailData = reactive<AccountModel>({} as AccountModel);
const [Drawer, drawerApi] = useVbenDrawer({
  async onOpenChange(isOpen) {
    try {
      if (isOpen) {
        const data = drawerApi.getData<AccountModel>();
        // 是否需要渲染接口数据
        if (data.userId) {
          const result = await getAccountInfo(data.userId);
          Object.assign(detailData, result);
        } else {
          // 重置数据
          Object.assign(detailData, {} as AccountModel);
        }
      }
    } catch {
      // 错误处理
    }
  },
});
</script>

<template>
  <Drawer>
    <Descriptions bordered :column="2">
      <Descriptions.Item
        v-for="(item, key) in columns"
        :key="key"
        :label="item.label"
      >
        <span v-if="item.render">
          {{ item.render(detailData[item.fieldName]) }}
        </span>
        <span v-else>{{ detailData[item.fieldName] }}</span>
      </Descriptions.Item>
    </Descriptions>
  </Drawer>
</template>

<style lang="less" scoped></style>
