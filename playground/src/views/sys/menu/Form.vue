<script lang="ts" setup>
import type { SystemMenu } from '#sys/_api';

import { computed, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { editMenu, menuInfo, saveMenu } from '#sys/_api';
import { breakpointsTailwind, useBreakpoints } from '@vueuse/core';
import { notification } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';

import { convertKeys, numberOrBoolean, schema } from './form.data';

const emit = defineEmits<{ success: [] }>();
const loading = ref(false);

const breakpoints = useBreakpoints(breakpointsTailwind);
const isHorizontal = computed(() => breakpoints.greaterOrEqual('md').value);

const [Form, formApi] = useVbenForm({
  commonConfig: {
    colon: true,
    formItemClass: 'col-span-2 md:col-span-1',
    labelWidth: 135,
  },
  schema,
  showDefaultActions: false,
  wrapperClass: 'grid-cols-2 gap-x-4',
});

const [Drawer, drawerApi] = useVbenDrawer({
  onBeforeClose() {
    if (loading.value) return false;
  },
  onConfirm: onSubmit,
  async onOpenChange(isOpen) {
    if (isOpen) {
      const data = drawerApi.getData<SystemMenu>();
      const { id } = data;
      // 查看详情
      if (id) {
        let info = await menuInfo(id);
        info = await numberOrBoolean(info, convertKeys, 'boolean');
        const { iframeSrc, link, type } = info;
        // 处理外链
        if (type === 'link') info.linkSrc = link;
        // 处理内嵌
        else if (type === 'embedded') info.linkSrc = iframeSrc;
        formApi.setValues(info);
      } else {
        formApi.setValues(data);
      }
    }
  },
});

// 表单提交
async function onSubmit() {
  const { valid } = await formApi.validate();
  if (valid) {
    drawerApi.lock();

    const data = await formApi.getValues<Omit<SystemMenu, 'children' | 'id'>>();
    const { linkSrc, type } = data;
    data.link = '';
    data.iframeSrc = '';
    if (type === 'link') {
      // 处理外链
      data.link = linkSrc;
      data.path = '';
    } else if (type === 'embedded') {
      // 处理内嵌
      data.iframeSrc = linkSrc;
    }
    delete data.linkSrc;

    // 处理组件
    if (['catalog'].includes(type)) {
      data.component = '';
    } else if (['embedded', 'link'].includes(type)) {
      data.component = 'IFrameView';
    } else if (['micro'].includes(type)) {
      // data.component = 'MicroAppView';
      data.component = 'MicroAppView';
    }

    try {
      const menuParams = await numberOrBoolean(data, convertKeys, 'number');
      await (menuParams?.id ? editMenu(menuParams) : saveMenu(menuParams));

      notification.success({
        description: `${menuParams?.id ? '编辑' : '新增'}： ${menuParams.title}(${menuParams.name}) 完成`,
        key: 'is-account-submitting',
        message: `${menuParams?.id ? '编辑成功' : '新增成功'}`,
      });
      emit('success');
      drawerApi.close();
    } catch (error) {
      throw new Error(`${error}`);
    } finally {
      drawerApi.unlock();
    }
  }
}
</script>
<template>
  <Drawer class="w-full max-w-[900px]">
    <Form class="mx-4" :layout="isHorizontal ? 'horizontal' : 'vertical'" />
  </Drawer>
</template>
