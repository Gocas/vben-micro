import type { Recordable } from '@vben/types';

import type { VbenFormSchema } from '#/adapter/form';

import { h } from 'vue';

import { IconifyIcon } from '@vben/icons';
import { getPopupContainer } from '@vben/utils';

import { BadgeVariants, menuTree } from '#sys/_api';

import { z } from '#/adapter/form';
import { $t } from '#/locales';
import { componentKeys } from '#/router/routes';

import { getMenuTypeOptions } from './data';

export const schema: VbenFormSchema[] = [
  {
    component: 'Input',
    dependencies: { show: false, triggerFields: [''] },
    fieldName: 'id',
    label: 'ID',
  },
  {
    component: 'RadioGroup',
    componentProps: {
      buttonStyle: 'solid',
      options: getMenuTypeOptions(),
      optionType: 'button',
    },
    defaultValue: 'menu',
    fieldName: 'type',
    formItemClass: 'col-span-2 md:col-span-2',
    label: '类型',
  },
  {
    component: 'Input',
    componentProps: { placeholder: 'System' },
    fieldName: 'name',
    help: () => ['name: "System"'].map((v) => h('p', v)),
    label: '组件名称',
    rules: z
      .string()
      .min(2, $t('ui.formRules.minLength', ['组件名称', 2]))
      .max(30, $t('ui.formRules.maxLength', ['组件名称', 30]))
      .refine(
        async (value: string) => {
          // TODO: 这里需要调用后端接口判断菜单名称是否存在
          // return !(await isMenuNameExists(value, formData.value?.id));
          return !!value;
        },
        (value) => ({
          message: $t('ui.formRules.alreadyExists', ['组件名称', value]),
        }),
      ),
  },
  {
    component: 'ApiTreeSelect',
    componentProps: {
      api: menuTree,
      class: 'w-full',
      filterTreeNode(input: string, node: Recordable<any>) {
        if (!input || input.length === 0) return true;
        const title: string = node.label ?? '';
        if (!title) return false;
        return title.includes(input) || $t(title).includes(input);
      },
      getPopupContainer,
      labelField: 'label',
      showSearch: true,
      treeDefaultExpandAll: true,
      valueField: 'id',
      childrenField: 'children',
    },
    fieldName: 'pid',
    label: $t('上级菜单'),
    renderComponentContent() {
      return {
        title({ label, meta }: { label: string; meta: Recordable<any> }) {
          const components: any[] = [];
          if (!label) return '';
          if (meta?.icon) {
            components.push(
              h(IconifyIcon, { class: 'size-4', icon: meta?.icon }),
            );
          }
          components.push(h('span', { class: '' }, $t(label || '')));
          return h('div', { class: 'flex items-center gap-1' }, components);
        },
      };
    },
    rules: 'required',
  },
  {
    component: 'Input',
    componentProps: { placeholder: '系统管理' },
    fieldName: 'title',
    help: () => ['meta.title: "系统管理"'].map((v) => h('p', v)),
    label: '菜单名称',
    rules: 'required',
    // componentProps() {
    //   // 不需要处理多语言时就无需这么做
    //   return {
    //     addonAfter: titleSuffix.value,
    //     onChange({ target: { value } }: ChangeEvent) {
    //       titleSuffix.value = value && $te(value) ? $t(value) : undefined;
    //     },
    //   };
    // },
  },
  {
    component: 'Input',
    componentProps: { placeholder: '/system' },
    dependencies: {
      show: (values) =>
        ['catalog', 'embedded', 'menu', 'micro'].includes(values.type),
      triggerFields: ['type'],
    },
    fieldName: 'path',
    help: () => ['path: "/system"'].map((v) => h('p', v)),
    label: '路由地址',
    rules: z
      .string()
      .min(2, $t('ui.formRules.minLength', [$t('system.menu.path'), 2]))
      .max(100, $t('ui.formRules.maxLength', [$t('system.menu.path'), 100]))
      .refine(
        (value: string) => {
          return value.startsWith('/');
        },
        $t('ui.formRules.startWith', [$t('system.menu.path'), '/']),
      )
      .refine(
        async (value: string) => {
          // TODO: 这里需要调用后端接口判断菜单路径是否存在
          // return !(await isMenuPathExists(value, formData.value?.id));
          return !!value;
        },
        (value) => ({
          message: $t('ui.formRules.alreadyExists', [
            $t('system.menu.path'),
            value,
          ]),
        }),
      ),
  },
  {
    component: 'Input',
    dependencies: {
      show: (values) => {
        return ['embedded', 'menu', 'micro'].includes(values.type);
      },
      triggerFields: ['type'],
    },
    fieldName: 'activePath',
    help: $t('system.menu.activePathHelp'),
    label: '激活路径',
    rules: z
      .string()
      .min(2, $t('ui.formRules.minLength', [$t('system.menu.path'), 2]))
      .max(100, $t('ui.formRules.maxLength', [$t('system.menu.path'), 100]))
      .refine(
        (value: string) => {
          return value.startsWith('/');
        },
        $t('ui.formRules.startWith', [$t('system.menu.path'), '/']),
      )
      .refine(async (value: string) => {
        // TODO: 这里需要调用后端接口判断菜单路径是否存在
        // return await isMenuPathExists(value, formData.value?.id);
        return !!value;
      }, $t('system.menu.activePathMustExist'))
      .or(z.literal(''))
      .optional(),
  },
  {
    component: 'Input',
    componentProps: { placeholder: 'antd' },
    dependencies: {
      show: (values) => ['micro'].includes(values.type),
      triggerFields: ['type'],
    },
    fieldName: 'microName',
    help: () => ['meta.micro.microName: "antd"'].map((v) => h('p', v)),
    label: '微服务名称',
    rules: z
      .string()
      .min(2, $t('ui.formRules.minLength', ['子应用名称', 2]))
      .max(30, $t('ui.formRules.maxLength', ['子应用名称', 30]))
      .refine((value: string) => {
        return /^[a-z]+$/i.test(value);
      }, '子应用名称只能包含字母'),
  },
  {
    component: 'Input',
    componentProps: {
      addonBefore: 'Http://',
      placeholder: 'http://localhost:5666',
    },
    dependencies: {
      show: (values) => ['micro'].includes(values.type),
      triggerFields: ['type'],
    },
    fieldName: 'host',
    help: () =>
      ['meta.micro.host: "http://localhost:5666"'].map((v) => h('p', v)),
    label: '微服务地址',
    rules: z
      .string()
      .min(2, $t('ui.formRules.minLength', [$t('子应用地址'), 2]))
      .max(100, $t('ui.formRules.maxLength', [$t('子应用地址'), 100]))
      .refine((value: string) => {
        return !value.startsWith('/') && !value.endsWith('/');
      }, $t('子应用地址不能以 / 开头或结尾')),
  },
  {
    component: 'Input',
    componentProps: {
      placeholder: '/vben-antd',
    },
    dependencies: {
      show: (values) => ['micro'].includes(values.type),
      triggerFields: ['type'],
    },
    fieldName: 'baseRoute',
    help: () => ['meta.micro.baseRoute: "/vben-antd"'].map((v) => h('p', v)),
    label: '微服务基础路由',
    rules: z
      .string()
      .min(2, $t('ui.formRules.minLength', [$t('子应用基础路由'), 2]))
      .max(100, $t('ui.formRules.maxLength', [$t('子应用基础路由'), 100]))
      .refine((value: string) => {
        return value.startsWith('/') && !value.endsWith('/');
      }, $t('子应用基础路由必须以 / 开头 且 不能以 / 结尾')),
  },
  {
    component: 'Input',
    componentProps: {
      placeholder: '/workspace',
    },
    dependencies: {
      show: (values) => ['micro'].includes(values.type),
      triggerFields: ['type'],
    },
    fieldName: 'hashPath',
    help: () => ['meta.micro.hashPath: "/workspace"'].map((v) => h('p', v)),
    label: '微服务hash地址',
    rules: z
      .string()
      .min(2, $t('ui.formRules.minLength', [$t('子应用 hash'), 2]))
      .max(100, $t('ui.formRules.maxLength', [$t('子应用 hash'), 100]))
      .refine((value: string) => {
        return value.startsWith('/') && !value.endsWith('/');
      }, $t('微服务hash地址 必须以 / 开头 且 不能以 / 结尾')),
  },
  {
    component: 'IconPicker',
    componentProps: {
      prefix: 'carbon',
    },
    dependencies: {
      show: (values) => {
        return ['catalog', 'embedded', 'link', 'menu', 'micro'].includes(
          values.type,
        );
      },
      triggerFields: ['type'],
    },
    fieldName: 'icon',
    label: $t('图标'),
  },
  {
    component: 'IconPicker',
    componentProps: {
      prefix: 'carbon',
    },
    dependencies: {
      show: (values) => {
        return ['catalog', 'embedded', 'menu', 'micro'].includes(values.type);
      },
      triggerFields: ['type'],
    },
    fieldName: 'activeIcon',
    label: $t('激活图标'),
  },
  {
    component: 'AutoComplete',
    componentProps: {
      allowClear: true,
      class: 'w-full',
      filterOption(input: string, option: { value: string }) {
        return option.value.toLowerCase().includes(input.toLowerCase());
      },
      options: componentKeys.map((v) => ({ value: v })),
    },
    dependencies: {
      rules: (values) => {
        return values.type === 'menu' ? 'required' : null;
      },
      show: (values) => {
        return ['menu', 'micro'].includes(values.type);
      },
      triggerFields: ['type'],
    },
    fieldName: 'component',
    label: $t('页面组件'),
  },
  {
    component: 'Input',
    dependencies: {
      show: (values) => {
        return ['embedded', 'link'].includes(values.type);
      },
      triggerFields: ['type'],
    },
    fieldName: 'linkSrc',
    label: $t('链接地址'),
    rules: z.string().url($t('ui.formRules.invalidURL')),
  },
  {
    component: 'Input',
    dependencies: {
      rules: (values) => {
        return values.type === 'button' ? 'required' : null;
      },
      show: (values) => {
        return ['button', 'catalog', 'embedded', 'menu', 'micro'].includes(
          values.type,
        );
      },
      triggerFields: ['type'],
    },
    fieldName: 'authCode',
    label: $t('system.menu.authCode'),
  },
  {
    component: 'RadioGroup',
    componentProps: {
      buttonStyle: 'solid',
      options: [
        { label: $t('common.enabled'), value: 1 },
        { label: $t('common.disabled'), value: 0 },
      ],
      optionType: 'button',
    },
    defaultValue: 1,
    fieldName: 'status',
    label: $t('system.menu.status'),
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      class: 'w-full',
      options: [
        { label: $t('system.menu.badgeType.dot'), value: 'dot' },
        { label: $t('system.menu.badgeType.normal'), value: 'normal' },
      ],
    },
    dependencies: {
      show: (values) => {
        return values.type !== 'button';
      },
      triggerFields: ['type'],
    },
    fieldName: 'badgeType',
    label: $t('system.menu.badgeType.title'),
  },
  {
    component: 'Input',
    componentProps: (values) => {
      return {
        allowClear: true,
        class: 'w-full',
        disabled: values.badgeType !== 'normal',
      };
    },
    dependencies: {
      show: (values) => {
        return values.type !== 'button';
      },
      triggerFields: ['type'],
    },
    fieldName: 'badge',
    label: $t('system.menu.badge'),
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      class: 'w-full',
      options: BadgeVariants.map((v) => ({
        label: v,
        value: v,
      })),
    },
    dependencies: {
      show: (values) => {
        return values.type !== 'button';
      },
      triggerFields: ['type'],
    },
    fieldName: 'badgeVariants',
    label: $t('system.menu.badgeVariants'),
  },
  {
    component: 'Divider',
    dependencies: {
      show: (values) => {
        return !['button', 'link'].includes(values.type);
      },
      triggerFields: ['type'],
    },
    fieldName: 'divider1',
    formItemClass: 'col-span-2 md:col-span-2 pb-0',
    hideLabel: true,
    renderComponentContent() {
      return {
        default: () => $t('system.menu.advancedSettings'),
      };
    },
  },
  {
    component: 'Checkbox',
    dependencies: {
      show: (values) => {
        return ['menu', 'micro'].includes(values.type);
      },
      triggerFields: ['type'],
    },
    fieldName: 'keepAlive',
    renderComponentContent() {
      return { default: () => $t('缓存标签页') };
    },
  },
  {
    component: 'Checkbox',
    dependencies: {
      show: (values) => {
        return ['embedded', 'menu', 'micro'].includes(values.type);
      },
      triggerFields: ['type'],
    },
    fieldName: 'affixTab',
    renderComponentContent() {
      return { default: () => $t('固定在标签栏') };
    },
  },
  {
    component: 'Checkbox',
    dependencies: {
      show: (values) => !['button'].includes(values.type),
      triggerFields: ['type'],
    },
    fieldName: 'hideMenu',
    renderComponentContent() {
      return { default: () => '隐藏菜单' };
    },
  },
  {
    component: 'Checkbox',
    dependencies: {
      show: (values) => ['catalog', 'menu', 'micro'].includes(values.type),
      triggerFields: ['type'],
    },
    fieldName: 'hideChildrenMenu',
    renderComponentContent() {
      return { default: () => $t('隐藏子菜单') };
    },
  },
  {
    component: 'Checkbox',
    dependencies: {
      show: (values) => !['button', 'link'].includes(values.type),
      triggerFields: ['type'],
    },
    fieldName: 'hideBreadcrumb',
    renderComponentContent() {
      return { default: () => $t('在面包屑中隐藏') };
    },
  },
  {
    component: 'Checkbox',
    dependencies: {
      show: (values) => !['button', 'link'].includes(values.type),
      triggerFields: ['type'],
    },
    fieldName: 'hideTab',
    renderComponentContent() {
      return { default: () => $t('在标签栏中隐藏') };
    },
  },
];

// 数字 布尔 转换
export const convertKeys = [
  'hideMenu',
  'hideChildrenMenu',
  'hideBreadcrumb',
  'hideTab',
  'affixTab',
  'keepAlive',
];

/**
 * @description 数字 布尔 转换
 * @param {object} data - 转换的数据
 * @param {string[]} keys - 转换的字段
 * @param {'number' | 'boolean'} flag - 转换的类型
 * @returns {Promise<any>} - 转换后的数据
 */
export const numberOrBoolean = async (
  data: { [key: string]: any },
  keys: string[],
  flag: 'boolean' | 'number',
): Promise<any> => {
  switch (flag) {
    case 'boolean': {
      keys.forEach((key) => {
        data[key] = !!data[key];
      });
      return data;
    }
    case 'number': {
      keys.forEach((key) => {
        data[key] = +data[key];
      });
      return data;
    }
    default: {
      return data;
    }
  }
};
