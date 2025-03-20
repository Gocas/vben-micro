<script lang="ts" name="" setup>
import type { AccountModel } from '#sys/_api';

import { nextTick, onMounted, reactive, watch } from 'vue';

import { accountList, roleUsers } from '#sys/_api';
import { Col, Flex, Row } from 'ant-design-vue';
import { cloneDeep } from 'lodash-es';

import UserCard0 from '/images/UserCard01.png';
import UserCard1 from '/images/UserCard02.png';

// 参数
type PropsType = { roleParams: { id: number; office?: number } };
// 右侧树选中数据、角色id
const props = withDefaults(defineProps<PropsType>(), {
  roleParams: () => ({ id: -1 }),
});

const emits = defineEmits(['success']);

// 监听部门选择变化
watch(
  () => props.roleParams,
  ({ office }) => {
    if (office !== -1) getAccount(office);
  },
  { deep: true },
);

const UserCard = [UserCard0, UserCard1];

// 使用用户列表接口获取数据
const userList = reactive<AccountModel[]>([]);
async function getAccount(officeid: any = undefined) {
  try {
    userList.length = 0;
    await accountList({ currPage: 1, officeid, pageSize: 99_999 }).then(
      ({ list }) => Object.assign(userList, list),
    );
  } catch (error) {
    console.warn(error);
  }
}
// 当前角色下已分配用户列表
const selectUserList = reactive<Array<number | string>>([]);
// 备份
let _selectUserList: any[] = [];

// 获取当前角色下已授权用户
async function getRoleUsers() {
  const { id, office } = props.roleParams;
  const roleId = id;
  const officeId = office === -1 ? undefined : office;
  await roleUsers({ officeId, roleId }).then((res) => {
    Object.assign(
      selectUserList,
      res.map((v: AccountModel) => Number(v.userId)),
    );
    _selectUserList = cloneDeep(selectUserList);
  });
}

// 取消/选择用户 数据传回
function checkUser(user: AccountModel) {
  if (selectUserList.includes(user.userId)) {
    const _index = selectUserList.indexOf(user.userId);
    selectUserList.splice(_index, 1);
  } else {
    selectUserList.push(user.userId);
  }
  emits('success', selectUserList);
}

// 初始化数据
onMounted(() => {
  nextTick(() => {
    getAccount();
    getRoleUsers();
  });
});
</script>
<template>
  <Row :gutter="[16, 16]" class="p-2">
    <Col
      class="xs:w-1/1 sm:w-1/2 md:w-1/2 lg:w-1/3 xl:w-1/4"
      v-for="(item, key) in userList"
      :key="key"
    >
      <!-- TODO:直接绑定到Flex上不触发 -->
      <div @click="checkUser(item)">
        <Flex
          class="card-item"
          :class="[
            selectUserList.includes(item.userId)
              ? 'active'
              : _selectUserList.includes(item.userId)
                ? 'cancel'
                : '',
          ]"
        >
          <img :src="UserCard[Number(item.sex)]" alt="头像" />
          <div class="card-content">
            <p>账号：{{ item.username }}</p>
            <p>昵称：{{ item.realName }}</p>
            <p>部门：{{ item.officeName }}</p>
          </div>
        </Flex>
      </div>
    </Col>
  </Row>
</template>

<style lang="less" scoped>
.card-item {
  max-height: 70px;
  border: 2px solid #ccc;
  padding: 5px;
  cursor: pointer;

  img {
    margin-right: 7px;
  }

  p {
    white-space: nowrap;
    line-height: 20px;
    margin: 0;
  }
}

.active {
  border: 2px solid #ef5050;
  background: url('/images/selected_red.png') 100% 0 no-repeat;
}

.cancel {
  border: 2px solid #006be6;
}
</style>
