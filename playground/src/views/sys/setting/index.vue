<script lang="ts" setup>
import type { SettingData } from './components/setting.data';

import { reactive, ref } from 'vue';

import { ColPage } from '@vben/common-ui';

import { Card, Flex } from 'ant-design-vue';

import {
  emailSettingList,
  lockSettingList,
  loginSettingList,
  smsSettingList,
  videoSettingList,
} from './components/setting.data';
import SettingContent from './components/settingContent.vue';

const props = reactive({
  leftCollapsedWidth: 0,
  leftCollapsible: false,
  leftMaxWidth: 20,
  leftMinWidth: 20,
  leftWidth: 20,
  resizable: false,
  rightWidth: 80,
  splitHandle: false,
  splitLine: false,
});
const active = ref(1);
const pageList: SettingData[] = [
  {
    data: loginSettingList,
    key: 1,
    name: '登录设置',
  },

  {
    data: lockSettingList,
    key: 2,
    name: '锁定设置',
  },
  {
    data: smsSettingList,
    key: 3,
    name: '短信设置',
  },
  {
    data: emailSettingList,
    key: 4,
    name: '邮箱设置',
  },
  {
    data: videoSettingList,
    key: 5,
    name: '视频设置',
  },
];
</script>

<template>
  <ColPage auto-content-height description="" v-bind="props">
    <template #left>
      <Flex
        gap="0"
        vertical
        class="border-border bg-card h-1/1"
        :style="{
          width: `100%`,
          height: '100%',
          borderRight: '1px solid #f0f0f0',
        }"
      >
        <div
          v-for="(tab, index) in pageList"
          :key="index"
          class="set-tab"
          :class="[active === tab.key ? 'set-tab-active' : '']"
          @click="active = tab.key"
        >
          {{ tab.name }}
        </div>
      </Flex>
    </template>
    <Card :title="pageList[active - 1]?.name" class="set-card">
      <template #title> </template>
      <SettingContent :setting-data="pageList[active - 1] as SettingData" />
    </Card>
  </ColPage>
</template>
<style lang="less" scoped>
::v-deep(.set-tab) {
  margin: 0 0 10px;
  padding: 8px 24px;
  border-right: 2px solid transparent;
  cursor: pointer;
  &:hover {
    color: #2a7dc9;
  }
}
.set-tab-active {
  background-color: #e6f4ff;
  color: #0960bd;
  text-shadow: 0 0 0.25px currentcolor;
  border-right: 2px solid #0861bd;
}
::v-deep(.set-card) {
  border: none;
  border-radius: 0;
  height: 100%;
  .ant-card-head {
    min-height: 38px;
    line-height: initial;
  }
}
</style>
