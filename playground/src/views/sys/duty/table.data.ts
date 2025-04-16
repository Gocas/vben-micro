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
  { field: 'dName', title: '职务' },
  { field: 'dSort', title: '排序', width: 150 },
  {
    cellRender: { name: 'CellTag', options: getMenuTypeOptions() },
    field: 'dStatus',
    title: '状态',
  },
  { field: 'remarks', title: '备注' },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    width: 80,
  },
];
// 分页表格配置
export const gridOptions = cloneDeep(grid);
