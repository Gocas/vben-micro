import type { VbenFormSchema } from '#/adapter/form';

import { h } from 'vue';

import { z } from '#/adapter/form';

import { getDeptList, getUserList } from '../api/index';

const oTypeOptions = [
  { label: '集团', value: 1 },
  { label: '分公司', value: 2 },
  { label: '部门', value: 3 },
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
    component: 'ApiTreeSelect' /** 组件 */,
    componentProps: {
      // 菜单接口
      api: getDeptList,
      // 菜单接口转options格式
      labelField: 'label',
      valueField: 'id',
      childrenField: 'children',
    },
    dependencies: {
      disabled(values) {
        return Number(values.id) === 1;
      },
      // 动态必填
      required({ id }) {
        return Number(id) !== 1;
      },
      // 动态rules
      rules({ id, pId }) {
        return z.coerce
          .string()
          .superRefine((_, ctx) => {
            if (Number(id) === 1 && pId) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: '根节点不能选择上级部门',
              });
            } else if (Number(pId) === Number(id)) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: '不能选择本身做为上级部门',
              });
            } else if (!Number(id) && !pId) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: '请选择上级部门',
              });
            }
          })
          .optional();
      },
      triggerFields: ['pId', 'id'],
    },
    fieldName: 'pId' /** 字段名，也作为自定义插槽的名称 */,
    label: '上级部门' /* 标签名 是string类型时会用于默认必选规则的消息提示 */,
  },
  {
    component: 'Input',
    fieldName: 'oName',
    label: '部门名称',
    rules: z
      .string()
      .min(1, { message: '请输入部门名称' })
      .max(64, { message: '请控制在64个字符以内' })
      .regex(/^\S+$/, { message: '禁止输入空格' }),
  },
  {
    component: 'InputNumber',
    defaultValue: 1,
    fieldName: 'oSort',
    label: '排序',
  },
  {
    component: 'Input',
    defaultValue: '分公司',
    dependencies: {
      show: () => false,
      triggerFields: ['oTypeName'],
    },
    fieldName: 'oTypeName',
    label: '类型name',
  },
  {
    component: 'RadioGroup',
    componentProps(values) {
      return {
        buttonStyle: 'solid',
        isButton: true,
        // numberToString: true,
        onSelect: (_key: any, option: { label: string; value: string }) => {
          values.oTypeName = option.label;
        },
        options: oTypeOptions,
        optionType: 'button',
        placeholder: '请选择类型',
        size: 'default',
      };
    },
    defaultValue: 2,
    fieldName: 'oType',
    label: '类型',
    // 动态组件参数
    rules: 'selectRequired',
  },
  {
    component: 'Input',
    dependencies: {
      show: () => false,
      triggerFields: ['oMasterName'],
    },
    fieldName: 'oMasterName',
    label: '负责人name',
  },
  {
    component: 'ApiSelect',
    componentProps(values) {
      return {
        api: getUserList,
        labelField: 'v',
        numberToString: true,
        onSelect: (_key: any, option: { label: string; value: string }) => {
          values.oMasterName = option.label;
        },
        resultField: 'k',
        valueField: 'k',
      };
    },
    fieldName: 'oMasterId',
    label: '负责人',
  },
  {
    component: 'Input',
    defaultValue: '',
    fieldName: 'oEmail',
    label: '邮箱',
    rules: z
      .string()
      .max(64, { message: '请控制在64个字符以内' })
      .email('请输入正确的邮箱')
      .or(z.literal(''))
      .optional(),
  },
  {
    component: 'Input',
    fieldName: 'oPhone',
    help: () => ['可输入手机号、电话号、4-6位内网号码'].map((v) => h('p', v)),
    label: '电话',
    rules: z
      .string()
      .regex(/^(1[3-9]\d{9}|0\d{2,3}-?\d{7,8}|\d{3,6})$/, '电话格式不正确')
      .or(z.literal(''))
      .optional(),
  },

  {
    component: 'Input',
    fieldName: 'oAddress',
    label: '地址',
    rules: z.string().max(128, { message: '请控制在128个字符以内' }).optional(),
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
