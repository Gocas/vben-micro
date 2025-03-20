/**
 * 系统管理路由
 */
import type { RouteRecordRaw } from 'vue-router';

import { BasicLayout } from '#/layouts';
import { $t } from '#/locales';

const sysRoutes: RouteRecordRaw[] = [
  {
    component: BasicLayout,
    meta: {
      icon: 'lucide:settings',
      order: 9999,
      title: $t('page.sys.title'),
    },
    name: 'System',
    path: '/system',
    children: [
      {
        name: 'SystemSetting',
        path: '/setting',
        component: () => import('#/views/sys/setting/index.vue'),
        meta: {
          // affixTab: true,
          icon: 'lucide:settings-2',
          title: $t('page.sys.setting'),
        },
      },
      {
        name: 'Organization',
        path: '/organization',
        // component: BasicLayout,
        meta: {
          icon: 'charm:organisation',
          order: 9999,
          title: $t('page.sys.organization'),
        },
        children: [
          {
            name: 'Dept',
            path: '/organization/dept',
            component: () => import('#/views/sys/dept/index.vue'),
            meta: {
              // affixTab: true,
              icon: 'lucide:settings-2',
              title: $t('page.sys.dept'),
            },
          },
          {
            name: 'Duty',
            path: '/organization/duty',
            component: () => import('#/views/sys/duty/index.vue'),
            meta: {
              // affixTab: true,
              icon: 'lucide:settings-2',
              title: $t('page.sys.duty'),
            },
          },
        ],
      },
      {
        name: 'Account',
        path: '/account',
        meta: {
          icon: 'clarity:users-solid',
          order: 9999,
          title: $t('page.sys.account'),
        },
        children: [
          {
            name: 'AccountList',
            path: '/account/list',
            component: () => import('#/views/sys/account/list/index.vue'),
            meta: {
              // affixTab: true,
              icon: 'clarity:license-outline-badged',
              title: $t('page.sys.account'),
            },
          },
          {
            name: 'OnlineAccountList',
            path: '/account/online',
            component: () => import('#/views/sys/account/online/index.vue'),
            meta: {
              // affixTab: true,
              icon: 'clarity:assign-user-solid',
              title: '在线用户',
            },
          },
          //
        ],
      },
    ],
  },
];
export default sysRoutes;
