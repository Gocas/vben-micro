// 分页参数
export interface AccountPageArg {
  currPage: number | string; // 当前页
  mobile?: number | string; // 手机
  officeid?: number | string; // 所属部门 左树选中节点id
  pageSize: number | string; // 每页条数
  realName?: number | string; // 昵称
}

// 账号返回值
export interface AccountModel {
  [key: string]: any;
  birthday?: string; // 生日
  dutyIds?: string; // 职务ID
  dutyNames?: string; // 职务
  email?: string; // 邮箱
  idCard?: string;
  ifForbidden?: string; // 是否禁用（0否1是）
  ifLock?: string; // 是否锁定（0否1是）
  mobile?: string; // 手机
  officeId: number | string;
  officeName: string; // 所属机构
  qqNum?: string;
  realName: string; // 昵称
  sex: number | string; // 性别（0女1男）
  userCode?: string; // 工号
  userId: number; // id
  username: string; // 账号
  weiChart?: string;
}
