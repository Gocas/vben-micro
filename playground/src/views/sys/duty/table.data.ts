// import { BasicColumn, FormSchema } from '/@/components/Table';
// import { getUserList } from '../api/index';
//
import type { VxeGridProps } from '#/adapter/vxe-table';

interface RowType {
  category: string;
  color: string;
  id: string;
  price: string;
  productName: string;
  releaseDate: string;
}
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
export const gridOptions: VxeGridProps<RowType> = {
  autoResize: true,
  // 是否显示边框
  border: true,
  // 表格配置
  columns,
  height: 'auto',
  // 分页配置
  pagerConfig: {
    align: 'right',
    pageSize: 10,
    pageSizes: [10, 20, 30, 40, 50],
  },
  // 代理配置
  proxyConfig: {
    // 响应解析
    response: { result: 'list', total: 'totalCount' },
  },
  // size: 'medium',
  rowConfig: { height: 50 },
  // 是否显示表头
  showHeader: true,
  // 是否显示斑马纹
  stripe: true,
  // 工具栏配置
  toolbarConfig: { custom: true, refresh: { code: 'query' } },
};
