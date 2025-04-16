/**
 * 徽标类型
 */
export enum BadgeType {
  Dot = 'dot',
  Normal = 'normal',
}

/**
 * 徽标颜色
 */
// export enum BadgeVariants {
//   Default = 'default',
//   Destructive = 'destructive',
//   Primary = 'primary',
//   Success = 'success',
//   Warning = 'warning',
// }
/** 徽标颜色集合 */
export const BadgeVariants = [
  'default',
  'destructive',
  'primary',
  'success',
  'warning',
] as const;
/**
 * 菜单类型，'catalog' | 'menu' | 'embedded' | 'link' | 'button'
 */
export enum Type {
  Button = 'button',
  Catalog = 'catalog',
  Embedded = 'embedded',
  Link = 'link',
  Menu = 'menu',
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

// 分页参数模型
export interface MenuPageParams {
  currPage: number | string; // 当前页
  name?: number | string; // 机构名称
  pageSize: number | string; // 每页条数
  pid?: number | string; // 左树选中节点id
}

/**
 * 子级
 */
export interface Meta {
  [property: string]: any;
  /**
   * 激活时显示的图标
   */
  activeIcon?: string;
  /**
   * 作为路由时，需要激活的菜单的Path
   */
  activePath?: string;
  /**
   * 固定在标签栏
   */
  affixTab?: boolean;
  /**
   * 在标签栏固定的顺序
   */
  affixTabOrder?: number;
  /**
   * 徽标内容
   */
  badge?: string;
  /**
   * 徽标类型
   */
  badgeType?: BadgeType;
  /**
   * 徽标颜色
   */
  badgeVariants?: (typeof BadgeVariants)[number];
  /**
   * 在菜单中隐藏下级
   */
  hideChildrenInMenu?: boolean;
  /**
   * 在面包屑中隐藏
   */
  hideInBreadcrumb?: boolean;
  /**
   * 在菜单中隐藏
   */
  hideInMenu?: boolean;
  /**
   * 在标签栏中隐藏
   */
  hideInTab?: boolean;
  /**
   * 菜单图标
   */
  icon: string;
  /**
   * 内嵌Iframe的URL
   */
  iframeSrc?: string;
  /**
   * 是否缓存页面
   */
  keepAlive?: boolean;
  /**
   * 外链页面的URL
   */
  link?: string;
  /**
   * 同一个路由最大打开的标签数
   */
  maxNumOfOpenTab?: number;
  /**
   * 无需基础布局
   */
  noBasicLayout?: boolean;
  /**
   * 是否在新窗口打开
   */
  openInNewWindow?: boolean;
  /**
   * 菜单排序
   */
  order: number;
  /**
   * 额外的路由参数
   */
  query?: { [key: string]: any };
  /**
   * 菜单标题
   */
  title: string;
}

/**
 * 系统菜单
 */
export interface SystemMenu {
  [property: string]: any;
  /**
   * 后端权限标识
   */
  authCode?: string;
  /**
   * 菜单元数据
   */
  children?: SystemMenu[];
  /**
   * 组件
   */
  component?: string;
  /**
   * 菜单ID
   */
  id: number;
  /**
   * 子级
   */
  meta?: Meta;
  /**
   * 菜单名称
   */
  name: string;
  /**
   * 路由路径
   */
  path: string;
  /**
   * 父级ID
   */
  pid?: number;
  /**
   * 重定向
   */
  redirect?: string;
  /**
   * 菜单类型，'catalog' | 'menu' | 'embedded' | 'link' | 'button'
   */
  type: Type;
}
