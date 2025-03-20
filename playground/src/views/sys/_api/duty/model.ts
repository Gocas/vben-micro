// 分页参数
export interface DutyPageArg {
  currPage: number | string; // 当前页
  pageSize: number | string; // 每页条数
}

// 职务详情
export interface DutyItem {
  dName: string; // 名称
  dSort: number; // 排序
  dStatus: string; // 状态（0正餐1停用）
  id?: number | string; // id
  remarks?: string; // 备注
}
