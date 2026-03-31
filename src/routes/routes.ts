import { lazy } from "react";
import { NoLazy } from "../01-lazyload/pages/NoLazy";


interface Route {
    to: string;
    path: string;
    name: string;
    Component: React.FC;
}

const LazyLayout = lazy(() => import(/* webpackChunkName: "LazyLayout" */'../01-lazyload/layout/LazyLayout'));

export const routes: Route[] = [
    {
        path: '/lazyload/*',
        to: '/lazyload/',
        name: 'Lazy - Dashboard',
        Component: LazyLayout
    },
    {
        to: '/no-lazy',
        path: '/no-lazy',
        name: 'No Lazy',
        Component: NoLazy
    },

]