import type { RouteRecordRaw } from 'vue-router';
import { DefaultLayout } from '../layout';
import { RouteNames, Routes } from './types';

const DefaultLayoutChildrenRoutes: RouteRecordRaw[] = [
    {
        path: RouteNames.Dashboard,
        component: () => import('@/pages/dashboard/ui/DashboardPage.vue'),
    },
];

export const routes: readonly RouteRecordRaw[] = [
    {
        path: Routes.Base,
        component: DefaultLayout,
        children: DefaultLayoutChildrenRoutes,
    },
];
