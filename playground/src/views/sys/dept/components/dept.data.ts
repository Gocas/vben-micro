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
