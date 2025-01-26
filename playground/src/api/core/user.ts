import type { UserInfo } from '@vben/types';

import { PrefixEnum } from '#/api/prefixEnum';
import { requestClient } from '#/api/request';

/**
 * 获取用户信息
 */
export async function getUserInfoApi() {
  return requestClient.get<UserInfo>(`${PrefixEnum.GOD}/sys/user/mine`);
}
