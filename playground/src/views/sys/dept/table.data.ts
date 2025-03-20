import type { VxeGridProps } from '#/adapter/vxe-table';

import { gridOptions as grid } from '#sys/_defout';
import { cloneDeep } from 'lodash-es';

// 表格字段信息
export const columns: VxeGridProps['columns'] = [
  { title: '序号', type: 'seq', width: 50 },
  { field: 'oname', minWidth: 120, title: '部门名称' },
  { field: 'otypeName', minWidth: 80, title: '类型' },
  { field: 'omasterName', minWidth: 120, title: '负责人' },
  { field: 'ophone', minWidth: 120, title: '电话' },
  { field: 'oaddress', minWidth: 200, title: '位置' },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    width: 80,
  },
];
// 分页表格配置
// 分页表格配置
export const gridOptions = cloneDeep(grid);
