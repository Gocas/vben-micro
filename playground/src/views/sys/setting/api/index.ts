import { PrefixEnum } from '#/api/prefixEnum';
import { requestClient } from '#/api/request';

type update = {
  confName: string;
  confRemarks: string;
  confValue: number;
  label: string;
};

enum Api {
  // 获取配置详情
  GetConfig = '/sys/config/get/',
  // 修改配置信息
  UpdateConfig = '/sys/config/update',
  //
}

/**
 * 获取配置详情
 * @param params 配置名称
 * @returns http://192.168.0.120/project/287/interface/api/26879
 */
export const getConfig = (params: string) =>
  requestClient.post(`${PrefixEnum.GOD}${Api.GetConfig}${params}`);

/**
 * 修改配置信息
 * @param params 参数
 * @returns http://192.168.0.120/project/287/interface/api/26837
 */
export const updateConfig = (params: update) =>
  requestClient.post(`${PrefixEnum.GOD}${Api.UpdateConfig}`, [params]);
