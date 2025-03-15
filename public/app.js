import { attachAuthStateChangeObserver } from "./controller/firebase_auth.js";
import { onClickHomeMenu, onClickPlayHistory, onClickSignOutMenu } from "./controller/menueventhandler.js";
import { routing } from "./controller/route_controller.js";
import { signinPageView } from "./view/signin_page.js";  // ✅ Import signinPageView

// menu button handlers
document.getElementById('menu-home').onclick = onClickHomeMenu;
document.getElementById('menu-play-history').onclick = onClickPlayHistory;
document.getElementById('menu-signout').onclick = onClickSignOutMenu;

attachAuthStateChangeObserver();

window.onload = function(e) {
    const pathname = window.location.pathname;
    const hash = window.location.hash;
    // console.log(pathname, hash);
    routing(pathname, hash);
}

window.onpopstate = function(e) {
    e.preventDefault();
    const pathname = window.location.pathname;
    const hash = window.location.hash;
    routing(pathname, hash);
}