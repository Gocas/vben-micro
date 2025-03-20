import type { AccountModel, AccountPageArg } from './model';

import { PrefixEnum } from '#/api/prefixEnum';
import { requestClient } from '#/api/request';

enum Api {
  // 账号详情
  AccountDetail = '/sys/user/info/',
  // 用户列表
  AccountList = '/sys/user/page',
  // 删除
  Del = '/sys/user/delete',
  // 部门树
  DeptList = '/sys/sysoffice/tree',
  // 修改账号
  EditAccount = '/sys/user/update',
  // 用户禁用、解禁
  IsDisable = '/sys/user/disable',
  // 用户解锁
  IsLock = '/sys/user/unlock/',
  // 新增账号
  SaveAccount = '/sys/user/save',
}
/**
 * 获取账号列表
 * @description 通过分页参数获取用户账号列表数据
 * @param {AccountPageArg} params - 分页查询参数
 * @returns  返回账号列表数据
 */
export const accountList = (params: AccountPageArg) =>
  requestClient.post(`${PrefixEnum.GOD}${Api.AccountList}`, params);

/**
 * 新增账号
 * @description 通过调用接口创建新的用户账号
 * @param {Partial<AccountModel>} params - 用户账号信息，包含部分或全部AccountModel字段
 * @returns {Promise<any>} 返回创建账号的请求结果
 */
export const addAccount = (params: Partial<AccountModel>): Promise<any> =>
  requestClient.post(`${PrefixEnum.GOD}${Api.SaveAccount}`, params);

/**
 * 删除账号
 * @description 通过调用接口创建新的用户账号
 * @param {number[]} id - 用户账号信息，包含部分或全部AccountModel字段
 * @returns {Promise<any>} 返回创建账号的请求结果
 */
export const deleteAccount = (id: number[]): Promise<any> =>
  requestClient.post(`${PrefixEnum.GOD}${Api.Del}`, id);

/**
 * 编辑账号
 * @description 通过调用接口创建新的用户账号
 * @param {Partial<AccountModel>} params - 用户账号信息，包含部分或全部AccountModel字段
 * @returns {Promise<any>} 返回创建账号的请求结果
 */
export const editAccount = (params: Partial<AccountModel>): Promise<any> =>
  requestClient.post(`${PrefixEnum.GOD}${Api.EditAccount}`, params);

/**
 * 获取账户详细信息
 * @description 通过用户ID获取账户的详细信息
 * @param {string | number} id - 用户ID
 * @returns {Promise<any>} 返回用户账户的详细信息
 */
export const getAccountInfo = (id: number | string): Promise<any> =>
  requestClient.get(`${PrefixEnum.GOD}${Api.AccountDetail}${id}`);

/**
 * 切换用户账号状态（禁用/启用）
 * @description 通过调用接口修改用户账号的启用或禁用状态
 * @param {object} params - 请求参数对象
 * @param {number | string} params.userId - 用户ID
 * @param {'enable' | 'disable'} params.status - 账号状态：enable-启用，disable-禁用
 * @returns {Promise<any>} 返回切换状态的请求结果
 */
export const switchDisable = (params: {
  status: 'disable' | 'enable';
  userId: number | string;
}): Promise<any> =>
  requestClient.post(`${PrefixEnum.GOD}${Api.IsDisable}`, params);

/**
 * 解锁用户账号
 * @param {number | string} userId - 用户ID
 * @returns {Promise<any>} 返回解锁操作的请求结果
 */
export const switchLock = (userId: number | string): Promise<any> =>
  requestClient.get(`${PrefixEnum.GOD}${Api.IsLock}${userId}`);

// /**
//  * 部门删除
//  * @param {string} id 部门 ID
//  */
// export const deleteDept = (id: string) =>
//   requestClient.get(`${PrefixEnum.GOD}${Api.DelDept}/${id}`);
// /**
//  * 部门修改
//  * @param {DeptItemInfo} params 部门信息
//  */
// export const editDept = (params: DeptItemInfo) =>
//   requestClient.post(`${PrefixEnum.GOD}${Api.EditDept}`, params);

// // 用户列表
// export const getUserList = (params?: {
//   officeId?: string;
// }): Promise<{ k: string; v: string }[]> =>
//   requestClient.post<{ k: string; v: string }[]>(
//     `${PrefixEnum.GOD}${Api.UserList}`,
//     params,
//   );
