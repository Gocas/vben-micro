import { BasicFetchResult } from '/@/api/model/baseModel';

// 部门分页列表
export interface DeptListItem {
  createTime: string;
  id: string;
  orderNo: string;
  remark: string;
  type: number;
}

// 部门分页参数
export interface DeptPageArg {
  currPage: number | string; // 当前页
  name: number | string; // 机构名称
  pageSize: number | string; // 每页条数
  pid: number | string; // 左树选中节点id
}

// 部门详情
export interface DeptItemInfo {
  id?: string; // id
  oAddress: string; // 位置
  oEmail: string; // 邮箱
  oMasterId: string; // 负责人id
  oMasterName: string; // 负责人名称
  oName: string; // 名称
  oPhone: string; // 电话
  oSort: number; // 排序(默认为1)
  oType: number | string; // 类型（1集团2公司3部门）（必填）字典类型  officeType
  oTypeName: string; // 类型名称
  pId: string; // 父id
}

export interface MenuListItem {
  component: string;
  createTime: string;
  icon: string;
  id: string;
  orderNo: string;
  permission: string;
  status: number;
}

export interface RoleListItem {
  createTime: string;
  id: string;
  orderNo: string;
  roleName: string;
  roleValue: string;
  status: number;
}

/**
 * @description: Request list return value
 */

export type DeptListGetResultModel = BasicFetchResult<DeptListItem>;
// 部门分页
export type DeptPageResultModel = BasicFetchResult<DeptItemInfo>;

export type MenuListGetResultModel = BasicFetchResult<MenuListItem>;

export type RolePageListGetResultModel = BasicFetchResult<RoleListItem>;

export type RoleListGetResultModel = RoleListItem[];
