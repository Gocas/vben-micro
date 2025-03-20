import type { DutyItem, DutyPageArg } from './model';

import { PrefixEnum } from '#/api/prefixEnum';
import { requestClient } from '#/api/request';

enum Api {
  // 删除职务
  DeleteDuty = '/sys/sysduty/delete',
  // 职务列表
  DutyPage = '/sys/sysduty/page',
  // 职务修改
  EditDuty = '/sys/sysduty/update',
  // 新增职务
  SaveDuty = '/sys/sysduty/save',
  // 可用职务列表
  SelectDut = '/sys/sysduty/select',
}
// 职务列表
export const dutyPage = (params: DutyPageArg) =>
  requestClient.post<DutyItem[]>(`${PrefixEnum.GOD}${Api.DutyPage}`, params);

// 新增职务
export const addDuty = (params: DutyItem) =>
  requestClient.post(`${PrefixEnum.GOD}${Api.SaveDuty}`, params);

// 删除职务
export const deleteDuty = (params: any[]) =>
  requestClient.post(`${PrefixEnum.GOD}${Api.DeleteDuty}`, params);

// 修改职务
export const editDuty = (params: DutyItem) =>
  requestClient.post(`${PrefixEnum.GOD}${Api.EditDuty}`, params);

// 可用职务列表
export const selectDuty = () =>
  requestClient.post<DutyItem[]>(`${PrefixEnum.GOD}${Api.SelectDut}`);
