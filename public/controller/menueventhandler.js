import { homePageView } from "../view/home_page.js";
import { playHistoryPageView } from "../view/play_history.js";
import { signOutFirebase } from "./firebase_auth.js";
import { routePathenames } from "./route_controller.js";

export function onClickHomeMenu(e) {
    history.pushState(null, null, routePaths.HOME);
    homePageView();
}

export function onClickPlayHistory(e) {
    history.pushState(null, null, routePaths.PLAYHISTORY);
    playHistoryPageView();
}

export async function onClickSignOutMenu(e) {
    await signOutFirebase(e);
}