import { PrefixEnum } from '#/api/prefixEnum';
import { requestClient } from '#/api/request';

enum Api {
  // 在线用户
  OnlineList = '/sys/logininfo/onlinelist',
}
// 在线用户列表
export const onlineList = (params: {
  currPage: number; // 当前页数
  loginName?: string; // 账户名
  pageSize: number; // 每页条数
}) => requestClient.post(`${PrefixEnum.GOD}${Api.OnlineList}`, params);
