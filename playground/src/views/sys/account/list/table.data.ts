import type { AccountModel } from '#sys/_api';
import type { OnActionClickFn, VxeTableGridOptions } from '#sys/_defout';

import { h } from 'vue';

import { useAccess } from '@vben/access';

import { switchDisable, switchLock } from '#sys/_api';
import { gridOptions as grid } from '#sys/_defout';
import { objectOmit } from '@vueuse/core';
import { message, Modal, Tag } from 'ant-design-vue';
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

/**
 * 锁定状态改变
 * @param {object} params - 请求参数
 * @param {string} params.value - 期望改变的状态值
 * @param {string} params.row - 行数据
 * @returns 返回false则中止改变，返回其他值（undefined、true）则允许改变
 */
async function onLockChange({
  row,
  value,
}: {
  row: AccountModel;
  value: number;
}) {
  enum Status {
    '锁定',
    '解锁',
  }
  try {
    await confirm({
      content: `你要将账号 ${row.realName}(${row.username}) 【${Status[Number(value)]}】 吗？`,
      title: `切换状态`,
    });
    await switchLock(row.userId).then(() => {
      message.success(
        `账号 ${row.realName}(${row.username}) 已 ${Status[Number(value)]}`,
      );
      row.ifLock = '0';
    });
    return true;
  } catch {
    return false;
  }
}
// /**
//  * 多点登录
//  * @param value 期望改变的状态值
//  * @param row 行数据
//  * @returns 返回false则中止改变，返回其他值（undefined、true）则允许改变
//  */
// async function onLoginMorePointChange(value: number, row: AccountModel) {
//   enum Status {
//     '锁定',
//     '解锁',
//   }
//   try {
//     await confirm({
//       title: `切换状态`,
//       content: `你要将账号 ${row.realName}(${row.username}) 【${Status[Number(value)]}】 吗？`,
//     });
//     await switchLock(row.userId);
//     return true;
//   } catch {
//     return false;
//   }
// }

export function useColumns<T = AccountModel>(
  onActionClick: OnActionClickFn<T>,
): VxeTableGridOptions['columns'] {
  return [
    { title: '序号', type: 'seq', width: 50 },
    { field: 'officeName', minWidth: 95, title: '所属机构' },
    { field: 'realName', minWidth: 90, title: '昵称' },
    { field: 'username', minWidth: 90, title: '账号' },
    {
      field: 'sex',
      minWidth: 75,
      slots: { default: ({ row }) => h('span', Number(row.sex) ? '男' : '女') },
      title: '性别',
    },
    { field: 'userCode', minWidth: 85, title: '工号' },
    { field: 'dutyNames', minWidth: 120, title: '职务' },

    {
      cellRender: {
        attrs: { beforeChange: onStatusChange },
        name: hasAccessByCodes(['system:account:disable'])
          ? 'CellSwitch'
          : 'CellTag',
        options: [
          { color: 'success', label: '已启用', value: 0 },
          { color: 'error', label: '已禁用', value: 1 },
        ],
      },
      field: 'ifForbidden',
      title: '状态',
      width: 100,
    },
    {
      field: 'ifLock',
      slots: {
        default: ({ row }) => {
          const ifLock = Number(row.ifLock);
          const tagOptions = [
            { color: 'error', label: '已锁定', value: 1 },
            { color: 'success', label: '未锁定', value: 0 },
          ];
          const tagItem: any = tagOptions.find((item) => item.value === ifLock);
          return ifLock && hasAccessByCodes(['system:account:unlock'])
            ? h(
                Tag,
                {
                  ...tagItem,
                  onClick: () => onLockChange({ row, value: ifLock }),
                  style: { cursor: 'pointer', 'margin-inline-end': '0' },
                },
                { default: () => tagItem?.label },
              )
            : h(
                Tag,
                {
                  ...objectOmit(tagItem, ['label']),
                  style: { 'margin-inline-end': '0' },
                },
                { default: () => tagItem?.label ?? row.ifLock },
              );
        },
      },
      title: '是否锁定',
      width: 100,
    },
    {
      cellRender: {
        name: 'CellTag',
        options: [
          { color: 'success', label: '允许', value: 1 },
          { color: 'error', label: '不允许', value: 0 },
        ],
        props: { style: { 'margin-inline-end': '0' } },
      },
      field: 'loginMorePoint',
      title: '多点登录',
      width: 100,
    },
    {
      align: 'center',
      cellRender: {
        attrs: {
          nameField: 'realName',
          nameTitle: '账号',
          onClick: onActionClick,
        },
        name: 'CellOperation',
        options: [
          {
            code: 'detail',
            icon: 'clarity:info-standard-line',
            style: { color: '#57D18B' },
            text: '',
          },
          { code: 'edit', icon: 'clarity:note-edit-line', text: '' },
          { code: 'delete', icon: 'clarity:trash-line', text: '' },
        ],
        props: { class: '!pl-0.5 !pr-0.5' },
      },
      field: 'operation',
      fixed: 'right',
      minWidth: 90,
      title: '操作',
    },
  ];
}
// 分页表格配置
export const gridOptions = cloneDeep(grid);

export const searchOptions = {
  // 所有表单项共用，可单独在表单内覆盖
  commonConfig: {
    colon: true,
    componentProps: { class: 'w-full ' },
    labelWidth: 60,
  },
  schema: [
    {
      component: 'Input',
      fieldName: 'name',
      label: '昵称',
    },
    { component: 'Input', fieldName: 'id', label: '账号' },
    {
      component: 'Select',
      componentProps: {
        allowClear: true,
        options: [
          { label: '启用', value: 1 },
          { label: '禁用', value: 0 },
        ],
      },
      fieldName: 'status',
      label: '状态',
    },
  ],
  showCollapseButton: false,
  submitOnChange: true,
  wrapperClass: 'grid-cols-1 md:grid-cols-4',
};
