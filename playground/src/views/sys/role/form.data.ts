import type { VbenFormSchema } from '#/adapter/form';

import { z } from '#/adapter/form';

export function useFormSchema(): VbenFormSchema[] {
  return [
    {
      component: 'Input',
      dependencies: { show: false, triggerFields: [''] },
      fieldName: 'id',
      label: 'id',
    },
    {
      component: 'Input',
      fieldName: 'roleName',
      formItemClass: 'col-span-2 items-baseline',
      label: '角色名称',
      rules: z
        .string()
        .min(2, { message: '请设置3个字符以上的账号' })
        .max(64, { message: '请控制在64个字符以内' })
        .regex(/^\S+$/, { message: '禁止输入空格' })
        .regex(/^[\w\u4E00-\u9FA5]+$/, '不能包含特殊字符'),
    },
    {
      component: 'RadioGroup',
      componentProps: {
        buttonStyle: 'solid',
        options: [
          { label: '是', value: '1' },
          { label: '否', value: '0' },
        ],
        optionType: 'button',
      },
      defaultValue: '0',
      fieldName: 'useAble',
      label: '是否可用',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        buttonStyle: 'solid',
        options: [
          { label: '是', value: '1' },
          { label: '否', value: '0' },
        ],
        optionType: 'button',
      },
      defaultValue: '0',
      fieldName: 'ifAdmin',
      label: '是否为管理员',
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: {
        maxlength: 256,
        showCount: true,
      },
      fieldName: 'remarks',
      formItemClass: 'col-span-2 items-baseline',
      label: '描述',
    },
    {
      component: 'Input',
      fieldName: 'permission',
      // formItemClass: 'items-start',
      formItemClass: 'col-span-2 items-baseline',
      label: '授权',
      modelPropName: 'modelValue',
    },
  ];
}
