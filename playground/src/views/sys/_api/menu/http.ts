import type { MenuTreeItem } from './model';

import { PrefixEnum } from '#/api/prefixEnum';
import { requestClient } from '#/api/request';

enum Api {
  // 删除菜单
  DeleteMenu = '/sys/sysmenu/delete/',
  // 编辑菜单
  EditMenu = '/sys/sysmenu/update',
  // 菜单详情
  MenuInfo = '/sys/sysmenu/info/',
  // 菜单列表
  MenuList = '/sys/sysmenu/page',
  // 菜单树
  MenuTree = '/sys/sysmenu/tree',
  // 菜单树添加
  SaveMenuTree = '/sys/sysmenu/save',
}
/**
 * 菜单树
 * @returns {Promise<RoleItem[]>} 返回一个 Promise 解析为角色信息。
 */
export const menuTree = (): Promise<MenuTreeItem> =>
  requestClient.get<MenuTreeItem>(`${PrefixEnum.GOD}${Api.MenuTree}`);
