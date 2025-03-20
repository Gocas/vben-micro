<script lang="ts" name="" setup>
import type { RolePageModel } from '#sys/_api';

import { nextTick, reactive, ref } from 'vue';

import { ColPage, useVbenDrawer } from '@vben/common-ui';

import { bindUsers } from '#sys/_api';
import DeptTree from '#sys/dept/Tree.vue';
import { notification } from 'ant-design-vue';

import UserCard from './AUserCard.vue';

const colPageProps = reactive({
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

const roleParams = reactive({
  id: -1,
  office: -1,
});

// 组织树选择
const officeId = ref();
// 角色id
const roleId = ref<number>(-1);

function handleSelect({ id = '' }) {
  officeId.value = id;
  roleParams.office = Number(id);
}
const userIds = ref([]);
function userCardCallBack(ids: []) {
  userIds.value = ids;
}
const roleName = ref('');
const [Drawer, drawerApi] = useVbenDrawer({
  // 提交
  async onConfirm() {
    try {
      drawerApi.lock();
      bindUsers({
        roleId: roleId.value,
        userIds: userIds.value.join(','),
      }).then(() => {
        notification.success({
          description: `角色： ${roleName.value} 分配完成`,
          key: 'is-role-submitting',
          message: `分配成功`,
        });
        drawerApi.close();
      });
    } catch (error) {
      throw new Error(`${error}`);
    } finally {
      drawerApi.unlock();
    }
  },
  async onOpenChange(isOpen) {
    const { id, roleName: role } = drawerApi.getData<RolePageModel>();
    roleId.value = id;
    roleParams.id = Number(id);

    roleName.value = role;
    if (isOpen) {
      await nextTick();
    }
  },
});
</script>
<template>
  <Drawer class="!p-0">
    <ColPage
      auto-content-height
      description=""
      v-bind="colPageProps"
      content-class="!p-0"
    >
      <template #left>
        <DeptTree class="mr-2 p-2" @select="handleSelect" />
      </template>
      <UserCard :role-params="roleParams" @success="userCardCallBack" />
    </ColPage>
  </Drawer>
</template>

<style lang="less" scoped></style>
