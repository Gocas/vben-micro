import type { DeptItemInfo, DeptPageArg, TreeNode } from './deptModel';

// import {
//   DeptListItem,
//   DeptPageArg,
//   DeptItemInfo,
//   DeptPageResultModel,
//   DeptListGetResultModel,
// } from './deptModel';
import { PrefixEnum } from '#/api/prefixEnum';
import { requestClient } from '#/api/request';

import { addAncestors } from './deptModel';

enum Api {
  // 删除部门
  DelDept = '/sys/sysoffice/delete/',
  // 部门详情
  DeptInfo = '/sys/sysoffice/info/',
  // 部门树
  DeptList = '/sys/sysoffice/tree',
  // 部门分页列表
  DeptPage = '/sys/sysoffice/page',
  // 修改部门
  EditDept = '/sys/sysoffice/update',
  IsAccountExist = '/system/accountExist',
  // 新增部门
  SaveDept = '/sys/sysoffice/save',
  // 用户列表
  UserList = '/sys/user/select',
}
/**
 *  获取部门树
 * @param params
 * @returns
 */
export const getDeptList = async (): Promise<TreeNode | TreeNode[]> =>
  await requestClient
    .get(`${PrefixEnum.GOD}${Api.DeptList}`)
    .then(async (res) => {
      addAncestors(res, []);
      return res && Array.isArray(res) ? res : [res];
    });

// 部门分页
export const deptPage = (params: DeptPageArg) =>
  requestClient.post(`${PrefixEnum.GOD}${Api.DeptPage}`, params);

/**
 * 部门添加
 * @param {DeptItemInfo} params
 */
export const addDept = (params: DeptItemInfo) =>
  requestClient.post(`${PrefixEnum.GOD}${Api.SaveDept}`, params);
/**
 * 部门删除
 * @param {string} id 部门 ID
 */
export const deleteDept = (id: string) =>
  requestClient.get(`${PrefixEnum.GOD}${Api.DelDept}/${id}`);
/**
 * 部门修改
 * @param {DeptItemInfo} params 部门信息
 */
export const editDept = (params: DeptItemInfo) =>
  requestClient.post(`${PrefixEnum.GOD}${Api.EditDept}`, params);
/**
 * 部门详情
 * @param {string} id 部门 ID
 * @returns {Promise<DeptItemInfo>} 返回一个 Promise 解析为部门信息。
 */
export const getDeptInfo = (id: string): Promise<DeptItemInfo> =>
  requestClient.get<DeptItemInfo>(`${PrefixEnum.GOD}${Api.DeptInfo}${id}`);

// 用户列表
export const getUserList = (params?: {
  officeId?: string;
}): Promise<{ k: string; v: string }[]> =>
  requestClient.post<{ k: string; v: string }[]>(
    `${PrefixEnum.GOD}${Api.UserList}`,
    params,
  );

// export const getUserList = (params?: { officeId?: string }) =>
//   defHttp.post<{ k: string; v: string }[]>({
//     url: `${PrefixEnum.GOD}${Api.UserList}`,
//     params,
//   });
