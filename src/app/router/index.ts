import { createRouter, createWebHistory, type RouterOptions } from 'vue-router';
import { routes } from './routes.ts';

const routerOptions: RouterOptions = {
    routes,
    history: createWebHistory(),
};

export const router = createRouter(routerOptions);
