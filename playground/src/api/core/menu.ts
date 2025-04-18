import { PrefixEnum } from '#/api/prefixEnum';
import { requestClient } from '#/api/request';

/**
 * 获取路由表
 */
export async function getMenuListApi() {
  return requestClient.get(`${PrefixEnum.GOD}/sys/sysmenu/menuRoute`);
}

export const getAllMenusApi = getMenuListApi;
