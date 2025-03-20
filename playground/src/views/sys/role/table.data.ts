import type { AccountModel } from '#sys/_api';
import type { OnActionClickFn, VxeTableGridOptions } from '#sys/_defout';

import { useAccess } from '@vben/access';

import { switchDisable } from '#sys/_api';
import { gridOptions as grid } from '#sys/_defout';
import { message, Modal } from 'ant-design-vue';
import { cloneDeep } from 'lodash-es';

const { hasAccessByCodes } = useAccess();
/**
 * 将Antd的Modal.confirm封装为promise，方便在异步函数中调用。
 * @param {object} params - 请求参数
 * @param {string} params.content - 提示内容
 * @param {string} params.title - 提示标题
 */
function confirm({ content, title }: { content: string; title: string }) {
  return new Promise((reslove, reject) => {
    Modal.confirm({
      content,
      onCancel: () => reject(new Error('已取消')),
      onOk: () => reslove(true),
      title,
    });
  });
}
/**
 * 状态改变
 * @param newStatus 期望改变的状态值
 * @param row 行数据
 * @returns 返回false则中止改变，返回其他值（undefined、true）则允许改变
 */
export async function onStatusChange(newStatus: number, row: AccountModel) {
  enum Status {
    '启用',
    '禁用',
  }
  try {
    await confirm({
      content: `你要将账号 ${row.realName}(${row.username}) 【${Status[Number(newStatus)]}】 吗？`,
      title: `切换状态`,
    });
    await switchDisable({
      status: Number(newStatus) ? 'disable' : 'enable',
      userId: row.userId,
    }).then(() => {
      message.success(
        `账号 ${row.realName}(${row.username}) 已 ${Status[Number(newStatus)]}`,
      );
    });
    return true;
  } catch {
    return false;
  }
}

// 表格字段信息
export function useColumns<T = AccountModel>(
  onActionClick: OnActionClickFn<T>,
): VxeTableGridOptions['columns'] {
  return [
    { title: '序号', type: 'seq', width: 50 },

    { field: 'roleName', title: '角色名称' },
    // { title: '角色分类', field: 'roleTypeName' },
    {
      cellRender: {
        name: 'CellTag',
        options: [
          { color: 'success', label: '是', value: 1 },
          { color: 'error', label: '否', value: 0 },
        ],
        props: { style: { 'margin-inline-end': '0' } },
      },
      field: 'useAble',
      title: '是否可用',
    },
    {
      cellRender: {
        name: 'CellTag',
        options: [
          { color: 'error', label: '系统管理员', value: 1 },
          { color: 'success', label: '普通用户', value: 0 },
        ],
        props: { style: { 'margin-inline-end': '0' } },
      },
      field: 'ifAdmin',
      title: '是否为管理员',
    },
    { field: 'updateTime', title: '更新时间', width: 180 },
    { field: 'remarks', title: '角色描述' },
    {
      align: 'center',
      cellRender: {
        attrs: {
          nameField: 'roleName',
          nameTitle: '角色',
          onClick: onActionClick,
        },
        name: 'CellOperation',
        options: [
          {
            code: 'allocation',
            icon: 'line-md:person-add',
            show: hasAccessByCodes(['system:role:user']),
            style: { color: '#57D18B' },
            text: '',
          },
          {
            code: 'edit',
            icon: 'clarity:note-edit-line',
            show: hasAccessByCodes(['system:role:updata']),
            text: '',
          },
          {
            code: 'delete',
            icon: 'clarity:trash-line',
            show: hasAccessByCodes(['system:role:delete']),
            text: '',
          },
        ],
        props: { class: '!pl-0.5 !pr-0.5' },
      },
      field: 'operation',
      fixed: 'right',
      title: '操作',
      width: 90,
    },
  ];
}

// 分页表格配置
export const gridOptions = cloneDeep(grid);

// 搜索表单配置
export const searchOptions = {
  // submitOnChange: true,
  // 所有表单项共用，可单独在表单内覆盖
  commonConfig: {
    colon: true,
    componentProps: { class: 'w-full ' },
    labelWidth: 80,
  },
  schema: [
    { component: 'Input', fieldName: 'loginName', label: '角色名称' },
    { component: 'Input', fieldName: 'loginName', label: '是否可用' },
  ],
  showCollapseButton: false,
  wrapperClass: 'grid-cols-1 md:grid-cols-4',
};
