import type { VbenFormSchema } from '#/adapter/form';

import { z } from '#/adapter/form';

const dStatusOptions = [
  { label: '正常', value: 0 },
  { label: '停用', value: 1 },
];
// 部门详情
export const formSchema: VbenFormSchema[] = [
  {
    component: 'Input',
    dependencies: { show: () => false, triggerFields: [''] },
    fieldName: 'id',
    label: 'id',
  },
  {
    component: 'Input',
    fieldName: 'dName',
    formItemClass: 'col-span-2 items-baseline',
    label: '职务名称',
    rules: z
      .string()
      .min(1, { message: '请输入职务名称' })
      .max(64, { message: '请控制在64个字符以内' })
      .regex(/^\S+$/, { message: '禁止输入空格' }),
  },
  {
    component: 'RadioGroup',
    componentProps: {
      buttonStyle: 'solid',
      options: dStatusOptions,
      optionType: 'button',
      size: 'default',
    },
    defaultValue: 0,
    fieldName: 'dStatus',
    label: '状态',
    rules: 'selectRequired',
  },
  {
    component: 'InputNumber',
    defaultValue: 1,
    fieldName: 'dSort',
    label: '排序',
  },
  {
    component: 'Textarea',
    componentProps: {
      maxlength: 256,
      showCount: true,
    },
    fieldName: 'remarks',
    formItemClass: 'col-span-2 items-baseline',
    label: '备注',
  },
];
