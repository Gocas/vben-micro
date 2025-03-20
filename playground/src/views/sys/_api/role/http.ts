import type {
  RoleInfoModel,
  RolePageModel,
  RolePageParams,
  RoleSelectModel,
} from './model';

import { PrefixEnum } from '#/api/prefixEnum';
import { requestClient } from '#/api/request';

enum Api {
  // 为角色绑定账号
  BindUsers = '/sys/sysrole/bind',
  // 删除
  DeleteRole = '/sys/sysrole/delete/',
  // 修改角色
  EditRole = '/sys/sysrole/update',
  // 角色详情
  RoleInfo = '/sys/sysrole/info/',
  // 角色全集列表
  RoleList = '/sys/sysrole/dictList',
  // 角色分页
  RolePageList = '/sys/sysrole/page',
  // 角色已绑定账号
  RoleUsers = '/sys/sysrole/users',
  // 添加角色
  SaveRole = '/sys/sysrole/save',
  // 设置角色状态
  SetRoleStatus = '/system/setRoleStatus',
}
/**
 * 角色全集下拉列表
 * @returns {Promise<RoleSelectModel[]>} 返回一个 Promise 解析为部门信息。
 */
export const roleSelectList = (): Promise<RoleSelectModel[]> =>
  requestClient.post<RoleSelectModel[]>(`${PrefixEnum.GOD}${Api.RoleList}`);

/**
 * 角色分页
 * @param {RolePageParams} params 角色分页参数
 * @returns {Promise<RolePageModel[]>} 返回一个 Promise 解析为角色信息。
 */
export const rolePage = (params: RolePageParams): Promise<RolePageModel[]> =>
  requestClient.post<RolePageModel[]>(
    `${PrefixEnum.GOD}${Api.RolePageList}`,
    params,
  );
/**
 * 添加角色
 * @param {RoleInfoModel} params 角色信息
 * @returns  返回一个 Promise 解析为角色信息。
 */
export const addRole = (params: RoleInfoModel) =>
  requestClient.post(`${PrefixEnum.GOD}${Api.SaveRole}`, params);

/**
 * 删除角色
 * @param {number} id 角色id
 * @returns 返回一个 Promise 解析为角色信息。
 */
export const deleteRole = (id: number) =>
  requestClient.delete(`${PrefixEnum.GOD}${Api.DeleteRole}${id}`);
/**
 * 修改角色
 * @param {RoleInfoModel} params 角色信息
 * @returns 返回一个 Promise 解析为角色信息。
 */
export const editRole = (params: RoleInfoModel) =>
  requestClient.put(`${PrefixEnum.GOD}${Api.EditRole}`, params);

/**
 * 角色详情
 * @param {number} id 角色id
 * @returns {Promise<RoleInfoModel>} 返回一个 Promise 解析为角色信息。
 */
export const roleInfo = (id: number): Promise<RoleInfoModel> =>
  requestClient.get<RoleInfoModel>(`${PrefixEnum.GOD}${Api.RoleInfo}${id}`);

/**
 * 获取角色已绑定的用户列表
 * @param {object} params - 请求参数
 * @param {string|string[]|number} params.roleId - 角色ID，可以是字符串、字符串数组或数字
 * @param {string|number|undefined} params.officeId - 可选的办公室ID
 * @returns {Promise<RoleInfoModel>} 返回一个Promise，解析为角色信息模型
 */
export const roleUsers = (params: {
  officeId?: number | string | undefined;
  roleId: number | string | string[];
}): Promise<RoleInfoModel> =>
  requestClient.post<RoleInfoModel>(
    `${PrefixEnum.GOD}${Api.RoleUsers}`,
    params,
  );

/**
 * 为角色绑定账号
 * @param {object} params - 请求参数
 * @param {number} params.roleId - 角色ID，可以是字符串、字符串数组或数字
 * @param {string} [params.userIds] - 可选的办公室ID
 * @returns 返回一个 Promise 解析为角色信息。
 */
export const bindUsers = (params: { roleId: number; userIds: string }) =>
  requestClient.post(`${PrefixEnum.GOD}${Api.BindUsers}`, params);
