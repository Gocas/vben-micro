import type { Dayjs } from 'dayjs';

import type { VbenFormSchema } from '#/adapter/form';

import { getDeptList, roleSelectList, selectDuty } from '#sys/_api';
import dayjs from 'dayjs';

import { z } from '#/adapter/form';

export function useFormSchema(): VbenFormSchema[] {
  return [
    {
      component: 'Input',
      dependencies: { show: false, triggerFields: [''] },
      fieldName: 'userId',
      label: 'id',
    },
    {
      component: 'Input',
      fieldName: 'username',
      label: '账号',
      rules: z
        .string()
        .min(3, { message: '请设置3个字符以上的账号' })
        .max(64, { message: '请控制在64个字符以内' })
        .regex(/^\S+$/, { message: '禁止输入空格' }),
    },
    {
      component: 'Input',
      fieldName: 'realName',
      label: '昵称',
      rules: z
        .string()
        .min(2, { message: '请输入不少于2个字符的用户名' })
        .max(64, { message: '请控制在64个字符以内' })
        .regex(/^\S+$/, { message: '禁止输入空格' }),
    },
    {
      component: 'Input',
      dependencies: { show: false, triggerFields: [''] },
      fieldName: 'officeName',
      label: '部门name',
    },
    {
      component: 'ApiTreeSelect' /** 组件 */,
      componentProps(values) {
        return {
          // 菜单接口
          api: getDeptList,
          // 菜单接口转options格式
          labelField: 'label',
          onSelect: (_key: any, option: { label: string; value: string }) => {
            values.officeName = option.label;
          },
          valueField: 'id',
          childrenField: 'children',
        };
      },
      fieldName: 'officeId',
      label: '部门',
      rules: 'selectRequired',
    },
    {
      component: 'Input',
      dependencies: { show: false, triggerFields: [''] },
      fieldName: 'dutyNames',
      label: '职务Names',
    },
    {
      component: 'ApiSelect',
      componentProps(values) {
        return {
          api: selectDuty,
          labelField: 'dName',
          numberToString: true,
          onSelect: (_key: any, option: { label: string; value: string }) => {
            values.dutyNames = option.label;
          },
          resultField: 'id',
          valueField: 'id',
        };
      },
      fieldName: 'dutyIds',
      label: '职务',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps() {
        return {
          api: roleSelectList,
          labelField: 'name',
          maxTagCount: 3,
          mode: 'multiple',
          resultField: 'id',
          valueField: 'id',
        };
      },
      fieldName: 'roleIds',
      label: '角色',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '允许', value: 1 },
          { label: '不允许', value: 0 },
        ],
      },
      defaultValue: 1,
      fieldName: 'loginMorePoint',
      label: '多点登录',
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'userCode',
      label: '工号',
      rules: z.string().max(64, { message: '请控制在64个字符以内' }).optional(),
    },
    {
      component: 'Input',
      fieldName: 'idCard',
      label: '身份证',
      rules: z
        .string()
        .regex(
          /^[1-9]\d{5}(18|19|20|21|22)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dX]$/i,
          '身份证格式不正确',
        )
        .or(z.literal(''))
        .optional(),
    },
    {
      component: 'DatePicker',
      componentProps() {
        return {
          disabledDate: (_: Dayjs) => _ >= dayjs(),
          format: 'YYYY-MM-DD',
          valueFormat: 'YYYY-MM-DD',
        };
      },
      fieldName: 'birthday',
      label: '生日',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '男', value: 1 },
          { label: '女', value: 0 },
        ],
      },
      defaultValue: 1,
      fieldName: 'sex',
      label: '性别',
    },
    {
      component: 'Input',
      fieldName: 'mobile',
      label: '手机号',
      rules: z
        .string()
        .regex(/^1[3-9]\d{9}$/, '手机号格式不正确')
        .or(z.literal(''))
        .optional(),
    },
    {
      component: 'Input',
      fieldName: 'email',
      label: '邮箱',
      rules: z
        .string()
        .max(64, { message: '请控制在64个字符以内' })
        .email('请输入正确的邮箱')
        .or(z.literal(''))
        .optional(),
    },
    {
      component: 'InputNumber',
      componentProps: { controls: false, precision: 0 },
      fieldName: 'qqNum',
      label: 'QQ',
      rules: z.coerce
        .number()
        .min(9999, { message: 'QQ位数应大于5位' })
        .max(10_000_000_000, { message: 'QQ位数应小于10位' })
        .or(z.literal(null))
        .or(z.literal(''))
        .optional(),
    },
    {
      component: 'Input',
      fieldName: 'weiChart',
      label: '微信',
      rules: z
        .string()
        .min(5, { message: '微信位数应大于5位' })
        .max(30, { message: '微信位数应小于30位' })
        .or(z.literal(''))
        .optional(),
    },
    {
      component: 'Textarea',
      componentProps: {
        maxlength: 256,
        showCount: true,
      },
      fieldName: 'remark',
      formItemClass: 'col-span-2 items-baseline',
      label: '备注',
    },
  ];
}
