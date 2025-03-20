import type { VxeGridProps } from '#/adapter/vxe-table';

import { gridOptions as grid } from '#sys/_defout';
import { cloneDeep } from 'lodash-es';

export function getMenuTypeOptions() {
  return [
    { color: 'success', label: '正常', value: 0 },
    { color: 'error', label: '停用', value: 1 },
  ];
}
// 表格字段信息
export const columns: VxeGridProps['columns'] = [
  { title: '序号', type: 'seq', width: 50 },
  { field: 'loginName', title: '账号' },
  { field: 'onlineNum', title: '在线设备数' },
  { field: 'lastSucIp', title: '最新登录ip' },
  { field: 'lastDevice', title: '在线设备' },
  {
    cellRender: {
      name: 'CellTag',
      options: [
        { color: 'success', label: '已启用', value: 0 },
        { color: 'error', label: '已禁用', value: 1 },
      ],
    },
    field: 'ifForbidden',
    title: '状态',
  },
  {
    cellRender: {
      name: 'CellTag',
      options: [
        { color: 'error', label: '已锁定', value: 1 },
        { color: 'success', label: '未锁定', value: 0 },
      ],
    },
    field: 'ifLock',
    title: '是否锁定',
  },
];

// 分页表格配置
const gridOptions = cloneDeep(grid);
gridOptions.columns = columns;
export { gridOptions };

export const searchOptions = {
  // submitOnChange: true,
  // 所有表单项共用，可单独在表单内覆盖
  commonConfig: {
    colon: true,
    componentProps: { class: 'w-full ' },
    labelWidth: 60,
  },
  schema: [{ component: 'Input', fieldName: 'loginName', label: '账号' }],
  showCollapseButton: false,
  wrapperClass: 'grid-cols-1 md:grid-cols-4',
};
