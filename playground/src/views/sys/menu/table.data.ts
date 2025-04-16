import type { SystemMenu } from '#sys/_api';

import type { OnActionClickFn, VxeTableGridOptions } from '#/adapter/vxe-table';

import { gridOptions as grid } from '#sys/_defout';
import { cloneDeep } from 'lodash-es';

import { $t } from '#/locales';

import { getMenuTypeOptions } from './data';

export function useColumns<T = SystemMenu>(
  onActionClick: OnActionClickFn<T>,
): VxeTableGridOptions['columns'] {
  return [
    {
      align: 'left',
      field: 'meta.title',
      fixed: 'left',
      slots: { default: 'title' },
      title: $t('system.menu.menuTitle'),
      treeNode: true,
      width: 250,
    },
    {
      align: 'center',
      cellRender: { name: 'CellTag', options: getMenuTypeOptions() },
      field: 'type',
      title: $t('system.menu.type'),
      width: 100,
    },
    {
      field: 'authCode',
      title: $t('system.menu.authCode'),
      width: 200,
    },
    {
      align: 'left',
      field: 'path',
      title: $t('system.menu.path'),
      width: 200,
    },

    {
      align: 'left',
      field: 'component',
      formatter: ({ row }) => {
        switch (row.type) {
          case 'catalog':
          case 'menu': {
            return row.component ?? '';
          }
          case 'embedded': {
            return row.meta?.iframeSrc ?? '';
          }
          case 'link': {
            return row.meta?.link ?? '';
          }
        }
        return '';
      },
      minWidth: 200,
      title: $t('system.menu.component'),
    },
    {
      cellRender: { name: 'CellTag' },
      field: 'status',
      title: $t('system.menu.status'),
      width: 100,
    },

    {
      align: 'right',
      cellRender: {
        attrs: {
          nameField: 'name',
          onClick: onActionClick,
        },
        name: 'CellOperation',
        options: [
          {
            code: 'append',
            icon: 'clarity:tree-view-line',
            style: { color: '#57D18B' },
            text: '',
          },
          {
            code: 'edit',
            icon: 'clarity:note-edit-line',
            text: '',
          },
          {
            code: 'delete',
            icon: 'clarity:trash-line',
            text: '',
          },
          {
            code: 'copy',
            icon: 'clarity:copy-line',
            style: { color: '#ABAB37' },
            text: '',
          },
        ],
      },
      field: 'operation',
      fixed: 'right',
      headerAlign: 'center',
      showOverflow: false,
      title: $t('system.menu.operation'),
      width: 165,
    },
  ];
}
const option = {
  keepSource: true,
  // stripe: true,
  pagerConfig: {
    enabled: false,
  },
  treeConfig: {
    parentField: 'pid',
    rowField: 'id',
    transform: false,
  },
};
// 分页表格配置
export const gridOptions = Object.assign({}, cloneDeep(grid), option);
