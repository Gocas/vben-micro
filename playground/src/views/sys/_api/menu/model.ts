// 分页参数模型
export interface MenuPageParams {
  currPage: number; // 当前页
  ifuse?: string; // 是否可用（0否1是）
  name?: string; // 角色名称
  pageSize: number; // 每页显示条数
  type?: string; // 角色类型
}

// 数据
export interface MenuTreeItem {
  children?: MenuTreeItem[];
  id: string;
  label: string;
  pid: string;
  sort?: number;
  type?: string;
}
