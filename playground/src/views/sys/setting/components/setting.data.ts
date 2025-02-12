//
// 参数
export type SettingData = {
  data: { [key: string]: any }[] /* 数据 */;
  key: number /* key */;
  name: string /* Title名称 */;
};
export type PropsType = {
  settingData: SettingData;
};
export interface LockItem {
  confName: string;
  confRemarks: string;
  confValue?: number;
  extra: string;
  label: string;
  type: 'number';
  unit: string;
  validate: { max: number; min: number; precision: number };
}
// 登录设置
export const loginSettingList = [
  {
    confName: 'loginType',
    confRemarks: '系统登录方式',
    confValue: ['1'],
    extra: '修改',
    label: '系统登录方式',
    options: [
      { label: '用户名密码登录', value: '1' },
      { label: '短信验证码登录', value: '2' },
      { label: '扫码登录', value: '3' },
    ],
    type: 'CheckboxGroup',
  },
  {
    confName: 'openVcode',
    confRemarks: '图片验证码',
    confValue: '1',
    extra: '修改',
    label: '是否开启登录图片验证码',
    options: [
      { label: '开启', value: '1' },
      { label: '关闭', value: '0' },
    ],
    type: 'RadioGroup',
  },
];

// 锁定设置
export const lockSettingList: LockItem[] = [
  {
    confName: 'lockCount',
    confRemarks: '用户名密码登录失败锁定次数',
    confValue: 5,
    extra: '修改',
    label: '锁定次数',
    type: 'number',
    unit: '次',
    validate: { max: 10, min: 3, precision: 0 },
  },
  {
    confName: 'lockMinute',
    confRemarks: '用户名密码登录失败达到上限锁定时长',
    confValue: 24,
    extra: '修改',
    label: '锁定时长',
    type: 'number',
    unit: '分钟',
    validate: { max: 1440, min: 1, precision: 0 },
  },
];

// 短信设置
export const smsSettingList = [
  {
    confName: 'smsMinut',
    confRemarks: '短信验证码有效时间（分钟）',
    confValue: 14,
    extra: '修改',
    label: '有效时间',
    type: 'number',
    unit: '',
    validate: { max: 60, min: 3, precision: 0 },
  },
  {
    confName: 'smsAppKey',
    confRemarks: '腾讯短信服务AppKey',
    confValue: '14b058358c7ca7c73653b58257262916',
    extra: '修改',
    label: '短信AppKey',
    type: 'text',
  },
  {
    confName: 'smsContentID',
    confRemarks: '腾讯短信验证码模板ID',
    confValue: '58739',
    extra: '修改',
    label: '验证码模板ID',
    type: 'text',
  },
  {
    confName: 'smsSign',
    confRemarks: '腾讯短信服务签名',
    confValue: '联创高科',
    extra: '修改',
    label: '签名',
    type: 'text',
  },
];

// 邮箱设置
export const emailSettingList = [
  {
    confName: 'mailUser',
    confRemarks: '邮箱账户',
    confValue: '',
    extra: '修改',
    label: '邮箱账户',
    type: 'text',
  },
  {
    confName: 'mailPwd',
    confRemarks: '邮箱密码',
    confValue: '',
    extra: '修改',
    label: '邮箱密码',
    type: 'text',
  },
  {
    confName: 'mailSmtp',
    confRemarks: '邮箱服务器地址',
    confValue: '',
    extra: '修改',
    label: '邮箱服务器地址',
    type: 'text',
  },
  {
    confName: 'mailPort',
    confRemarks: '邮箱服务器端口',
    confValue: '',
    extra: '修改',
    label: '邮箱服务器端口',
    type: 'number',
    validate: { max: 99_999, min: 1, precision: 0 },
  },
  {
    confName: 'mailAuth',
    confRemarks: '是否需要认证',
    confValue: '1',
    extra: '修改',
    label: '是否需要认证',
    options: [
      { label: '开启', value: '1' },
      { label: '关闭', value: '0' },
    ],
    type: 'RadioGroup',
  },
];

// 视频设置

export const videoSettingList = [
  {
    confName: 'client_id',
    confRemarks:
      '合作方Key 登录海康管理中心下的 `/artemis-web/consumer/index` 查看',
    confValue: '',
    extra: '修改',
    label: 'APPkey',
    type: 'text',
  },
  {
    confName: 'client_secret',
    confRemarks:
      '合作方Secret 登录海康管理中心下的 `/artemis-web/consumer/index` 查看',
    confValue: '',
    extra: '修改',
    label: 'APPsecret',
    type: 'text',
  },
];
