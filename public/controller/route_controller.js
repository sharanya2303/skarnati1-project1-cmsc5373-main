import { homePageView } from "../view/home_page.js";
import { playHistoryPageView } from "../view/play_history.js";

export const routePaths = {
    HOME: '/',
    PLAY_HISTORY: '/playhistory',
};

export const appRoutes = [
    { path: routePaths.HOME, view: homePageView },
    { path: routePaths.PLAY_HISTORY, view: playHistoryPageView },
];

export function navigateTo(pathname, hash) {
    const matchedRoute = appRoutes.find(route => route.path === pathname);

    if (matchedRoute) {
        if (hash && hash.length > 1) {
            matchedRoute.view(hash.slice(1));
        } else {
            matchedRoute.view();
        }
    } else {
        appRoutes[0].view();
    }
}
