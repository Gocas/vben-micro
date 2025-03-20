// 分页表格配置
import type { VxeGridProps } from '#/adapter/vxe-table';

export * from '#/adapter/vxe-table';

interface RowType {
  category: string;
  color: string;
  id: string;
  price: string;
  productName: string;
  releaseDate: string;
}
export const gridOptions: VxeGridProps<RowType> = {
  autoResize: true,
  // 是否显示边框
  border: true,
  height: 'auto',
  // 分页配置
  pagerConfig: {
    align: 'right',
    pageSize: 10,
    pageSizes: [10, 20, 30, 40, 50],
  },
  // 代理配置
  proxyConfig: {
    ajax: {},
    // 响应解析
    response: {
      result: 'list',
      total: 'totalCount',
    },
  },
  // size: 'medium',
  rowConfig: { height: 50 },
  // 是否显示表头
  showHeader: true,
  // 是否显示斑马纹
  stripe: true,
  // 工具栏配置
  toolbarConfig: {
    custom: true,
    refresh: { code: 'query' },
  },
};
