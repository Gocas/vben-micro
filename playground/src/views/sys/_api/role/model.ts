// 分页参数模型
export interface RolePageParams {
  currPage: number; // 当前页
  ifuse?: string; // 是否可用（0否1是）
  name?: string; // 角色名称
  pageSize: number; // 每页显示条数
  type?: string; // 角色类型
}
/**
 * 系统角色分页类型
 */
export interface RolePageModel {
  /** 创建人 ID */
  createBy: string;

  /** 角色创建时间 (格式: YYYY-MM-DD HH:mm:ss) */
  createTime: string;

  /** 数据权限范围 (为空时表示默认权限) */
  dataScope: string;

  /** 角色 ID */
  id: number;

  /** 是否为管理员角色 ("1" 表示管理员, "0" 表示普通角色) */
  ifAdmin: '0' | '1';

  /** 角色所属机构 ID (可能为空或 `null`) */
  officeId: null | number;

  /** 角色权限标识 (可能为空) */
  permission: string;

  /** 半权限标识 (可能为空, 用于部分权限系统) */
  permissionHalf: string;

  /** 角色备注信息 */
  remarks: string;

  /** 角色名称 */
  roleName: string;

  /** 角色类型 (可能为空, 需要进一步定义) */
  roleType: string;

  /** 角色类型名称 (可能为空) */
  roleTypeName: string;

  /** 最后更新人 ID */
  updateBy: string;

  /** 角色最后更新时间 (格式: YYYY-MM-DD HH:mm:ss) */
  updateTime: string;

  /** 角色是否可用 ("1" 表示可用, "0" 表示禁用) */
  useAble: '0' | '1';
}

// 数据
export interface RoleSelectModel {
  [key: string]: any;
  id: number;
  name: string;
}
// 角色详情返回模型
export interface RoleInfoModel {
  [key: string]: any;
  ifAdmin: string;
  permissions: string[];
  remark: string;
  roleName: string;
  useAble: string;
}
