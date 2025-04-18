import { roleSelectList } from '#sys/_api';

export const columns = [
  {
    fieldName: 'username',
    label: '账号',
  },
  {
    fieldName: 'realName',
    label: '昵称',
  },
  {
    fieldName: 'officeName',
    label: '部门',
  },
  {
    fieldName: 'dutyNames',
    label: '职务',
  },
  {
    fieldName: 'roleIds',
    label: '角色',
    render: async (curVal: string) => {
      if (!curVal) return '';
      const keys = curVal.split(',').map(Number);
      const list = await roleSelectList();
      if (keys && list) {
        return list
          .filter((item: any) => keys.includes(item.id))
          .map((item: any) => item.name)
          .join('、');
      }
      return '-';
    },
  },
  {
    fieldName: 'loginMorePoint',
    label: '多点登录',
    render: (curVal: number | string) => {
      return Number(curVal) ? '允许' : '不允许';
    },
  },
  {
    fieldName: 'userCode',
    label: '工号',
  },
  {
    fieldName: 'idCard',
    label: '身份证',
  },
  {
    fieldName: 'birthday',
    label: '生日',
  },
  {
    fieldName: 'sex',
    label: '性别',
    render: (curVal: number | string) => {
      return Number(curVal) ? '男' : '女';
    },
  },
  {
    fieldName: 'mobile',
    label: '手机号',
  },
  {
    fieldName: 'email',
    label: '邮箱',
  },
  {
    fieldName: 'qqNum',
    label: 'QQ',
  },
  {
    fieldName: 'weiChart',
    label: '微信',
  },
  {
    fieldName: 'remark',
    label: '备注',
  },
];
