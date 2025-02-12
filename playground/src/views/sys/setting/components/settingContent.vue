<script lang="ts" name="SettingContent" setup>
import type { PropsType } from './setting.data';

import { reactive, ref, watch } from 'vue';

import {
  Button,
  Checkbox,
  Input,
  InputNumber,
  List,
  notification,
  Radio,
} from 'ant-design-vue';

import { getConfig, updateConfig } from '../api/index';

const props = withDefaults(defineProps<PropsType>(), {
  settingData: () => ({ data: [], key: -1, name: '设置' }),
});
const ListItem = List.Item;
const ListItemMeta = List.Item.Meta;
const RadioGroup = Radio.Group;
const RadioButton = Radio.Button;
const CheckboxGroup = Checkbox.Group;
const InputPassword = Input.Password;

// 提示信息
// const { createMessage, notification } = useMessage();
const isLoading = ref('-1');
const paramsData = reactive<any>({});
const isEdit = reactive<string[]>([]);

watch(
  () => props.settingData,
  (val) => {
    // 接口获取当前配置
    val.data.forEach((item) => {
      getConfig(item.confName).then((res: any) => {
        // 处理登录方式参数
        paramsData[item.confName] =
          item.confName === 'loginType'
            ? res.confValue.split(',')
            : res.confValue;
      });
    });
  },
  { deep: true, immediate: true },
);
const pushEditId = (key: number) => {
  if (!isEdit.includes(`${props.settingData.key}-${key}`))
    isEdit.push(`${props.settingData.key}-${key}`);
};
// 修改配置
const editFn = (item: any, key: number) => {
  const _key = `${props.settingData.key}-${key}`;

  isLoading.value = _key;
  const { confName, confRemarks, label } = item;
  let confValue = paramsData[confName];
  try {
    // 处理登录方式参数
    if (confName === 'loginType') {
      confValue = confValue.join(',');
      if (confValue.length === 0) {
        notification.error({
          description: ``,
          message: `请至少选择一种登录方式`,
        });

        return;
      }
    }
    updateConfig({ confName, confRemarks, confValue, label }).then(() => {
      notification.success({ description: `修改成功`, message: `${label}` });
      let index: number = isEdit.indexOf(_key);
      while (index !== -1) {
        isEdit.splice(index, 1);
        index = isEdit.indexOf(_key);
      }
    });
  } finally {
    isLoading.value = '-1';
  }
};
</script>

<template>
  <List>
    <ListItem v-for="(item, key) in settingData.data" :key="item.confName">
      <ListItemMeta>
        <template #title>
          <span>{{ item.label }} :&nbsp;&nbsp;</span>
        </template>
        <template #description>
          <!--  -->
          <CheckboxGroup
            v-if="item.type === 'CheckboxGroup'"
            v-model:value="paramsData[item.confName]"
            :options="item.options"
            @change="pushEditId(key)"
          />
          <RadioGroup
            v-else-if="item.type === 'RadioGroup'"
            v-model:value="paramsData[item.confName]"
            button-style="solid"
            size="small"
            @change="pushEditId(key)"
          >
            <template v-for="option in item.options" :key="option.value">
              <RadioButton :value="option.value">
                {{ option.label }}
              </RadioButton>
            </template>
          </RadioGroup>
          <!--  -->
          <InputNumber
            v-else-if="item.type === 'number'"
            size="small"
            :min="(item.validate && item.validate.min) || 0"
            :max="(item.validate && item.validate.max) || 99999"
            :precision="(item.validate && item.validate.precision) || 0"
            v-model:value="paramsData[item.confName]"
            class="confValue"
            @change="pushEditId(key)"
          />
          <!--  -->
          <InputPassword
            v-else-if="item.type === 'InputPassword'"
            size="small"
            v-model:value="paramsData[item.confName]"
            class="confValue"
            @change="pushEditId(key)"
          />
          <!--  -->
          <Input
            v-else
            size="small"
            :name="item.confName"
            v-model:value="paramsData[item.confName]"
            class="confValue"
            @change="pushEditId(key)"
          />
          <!-- 单位 -->
          <span v-if="item.unit">&nbsp;&nbsp;{{ item.unit }}</span>
          <!-- 提交按钮 -->
          <Button
            v-show="isEdit.includes(`${settingData.key}-${key}`)"
            type="link"
            size="small"
            class="extra"
            :loading="isLoading === `${settingData.key}-${key}`"
            @click="editFn(item, key)"
          >
            {{ item.extra }}
          </Button>
          <div>{{ item.confRemarks || '' }}</div>
        </template>
      </ListItemMeta>
    </ListItem>
  </List>
</template>

<style lang="less" scoped>
.ant-list-item {
  position: relative;
}

.confValue {
  width: 270px !important;
}

.extra {
  position: absolute;
  top: 37px;
  color: #1890ff;
  font-weight: normal;
  cursor: pointer;
}
</style>
