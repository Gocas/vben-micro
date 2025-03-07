// 树节点
export interface TreeNode {
  ancestors?: string[]; // 祖先节点id的数组
  children?: TreeNode[]; // 可选字段，表示子节点
  disabled?: boolean; // 是否禁用
  id: string; // 节点id
  key: string; // 节点key
  label: string; // 节点名称
  pid: string; // 父节点id
  pinyin?: string; // 节点拼音
  sort: number; // 节点排序
  type: string; // 节点类型
}
// 处理树节点，添加key和ancestors字段
export const addAncestors = (
  node: TreeNode | TreeNode[],
  ancestors: string[] = [],
) => {
  if (Array.isArray(node)) {
    node.forEach((item) => {
      item.ancestors = ancestors;
      item.key = item.id;
      if (item.children) addAncestors(item.children, [...ancestors, item.id]);
      // else item.disabled = true;
    });
  } else {
    node.ancestors = ancestors;
    node.key = node.id;
    if (node.children) addAncestors(node.children, [...ancestors, node.id]);
    // else node.disabled = true;
  }
};

// 部门分页参数
export interface DeptPageArg {
  currPage: number | string; // 当前页
  name?: number | string; // 机构名称
  pageSize: number | string; // 每页条数
  pid: number | string; // 左树选中节点id
}

// 部门详情
export interface DeptItemInfo {
  id?: string; // id
  oAddress: string; // 位置
  oEmail: string; // 邮箱
  oMasterId: string; // 负责人id
  oMasterName: string; // 负责人名称
  oname?: string;
  oName: string; // 名称
  oPhone: string; // 电话
  oSort: number; // 排序(默认为1)
  oType: number | string; // 类型（1集团2公司3部门）（必填）字典类型  officeType
  oTypeName: string; // 类型名称
  pId: string; // 父id
}
// { title: '部门名称', field: 'oname', minWidth: 120 },
// { title: '类型', field: 'otypeName', minWidth: 80 },
// { title: '负责人', field: 'omasterName', minWidth: 120 },
// { title: '电话', field: 'ophone', minWidth: 120 },
// { title: '位置', field: 'oaddress', minWidth: 200 },
