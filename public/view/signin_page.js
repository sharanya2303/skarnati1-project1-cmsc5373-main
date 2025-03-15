import { root } from "./elements.js";
import { signinFirebase } from "../controller/firebase_auth.js";

export async function renderSigninPage() {
    const response = await fetch('/view/templates/signin_page_template.html', { cache: 'no-store' });

    const container = document.createElement('div');
    container.style.width = "400px";
    container.classList.add('m-4', 'p-4');
    container.innerHTML = await response.text();

    // Attach form submission event listener
    const signinForm = container.querySelector('form');
    signinForm.onsubmit = signinFirebase;

    root.innerHTML = ''; // Clear current content
    root.appendChild(container);
}
