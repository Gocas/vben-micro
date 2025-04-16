import type { MenuTreeItem, SystemMenu } from './model';

import { PrefixEnum } from '#/api/prefixEnum';
import { requestClient } from '#/api/request';

enum Api {
  // 删除菜单
  DeleteMenu = '/sys/sysmenu/delete/',
  // 编辑菜单
  EditMenu = '/sys/sysmenu/update',
  // 菜单详情
  MenuInfo = '/sys/sysmenu/info/',
  // 菜单树
  MenuTree = '/sys/sysmenu/tree',
  // 添加菜单
  SaveMenu = '/sys/sysmenu/save',
  // 菜单列表树
  TableTree = '/sys/sysmenu/table',
}

/**
 * @description 菜单列表树
 * @returns {Promise<SystemMenu[]>} 返回一个 Promise 解析为菜单列表树
 * @MethodAuthor: Goce'✘
 * @Date: 2025-04-09 09:24:41
 */
export const tableTree = (): Promise<SystemMenu[]> =>
  requestClient.get(`${PrefixEnum.GOD}${Api.TableTree}`);

/**
 * @description 增加菜单
 * @param {SystemMenu} params - 菜单信息
 * @MethodAuthor: Goce'✘
 * @Date: 2025-04-09 13:18:03
 */
export const saveMenu = (params: SystemMenu) =>
  requestClient.post(`${PrefixEnum.GOD}${Api.SaveMenu}`, params);

/**
 * @description 删除菜单
 * @param {number | string} id - 菜单id
 * @MethodAuthor: Goce'✘
 * @Date: 2025-04-15 09:35:44
 */
export const deleteMenu = (id: number | string) =>
  requestClient.get(`${PrefixEnum.GOD}${Api.DeleteMenu}${id}`);

/**
 * @description 编辑菜单
 * @param {SystemMenu} params - 菜单信息
 * @MethodAuthor: Goce'✘
 * @Date: 2025-04-15 09:31:26
 */
export const editMenu = (params: SystemMenu) =>
  requestClient.post(`${PrefixEnum.GOD}${Api.EditMenu}`, params);

/**
 * 菜单详情
 * @param {string|number} id - 菜单ID
 * @returns {Promise<any>} 返回一个 Promise 解析为菜单详情
 */
export const menuInfo = (id: number | string): Promise<any> =>
  requestClient.get<any>(`${PrefixEnum.GOD}${Api.MenuInfo}${id}`);

/**
 * 菜单树
 * @returns {Promise<RoleItem[]>} 返回一个 Promise 解析为角色信息。
 */
export const menuTree = async (): Promise<MenuTreeItem[]> =>
  await requestClient
    .get<MenuTreeItem[]>(`${PrefixEnum.GOD}${Api.MenuTree}`)
    .then(async (res) => {
      return res && Array.isArray(res) ? res : [res];
    });

// 计算祖先节点
export const addAncestors = async (
  node: MenuTreeItem | MenuTreeItem[],
  ancestors: string[] = [],
) => {
  if (Array.isArray(node)) {
    node.forEach(async (item) => {
      const children = item.children;
      const info = await menuInfo(item.id);
      Object.assign(item, info);
      if (children) addAncestors(children, [...ancestors, item.id]);
    });
  } else {
    const children = node.children;
    const info = await menuInfo(node.id);
    Object.assign(node, info);

    if (children) addAncestors(children, [...ancestors, node.id]);
  }
};
