import { currentUser } from "../controller/firebase_auth.js";
import { root } from "./elements.js";
import { protectedView } from "./protected_view.js";
import { DEV } from "../model/constant.js";
import { getAllPlayRecords,deleteAllPlayRecords } from "../controller/firestore_controller.js"; 

export async function playHistoryPageView() {
    if (!currentUser) {
        root.innerHTML = await protectedView();
        return;
    }

    try {
        const response = await fetch('/view/templates/play_history_page_template.html', { cache: 'no-store' });
        if (!response.ok) throw new Error("Failed to load play history template.");
        
        const divWrapper = document.createElement('div');
        divWrapper.innerHTML = await response.text();
        divWrapper.classList.add('m-4', 'p-4');
        root.innerHTML = '';
        root.appendChild(divWrapper);

        await loadPlayHistory(divWrapper);
    } catch (error) {
        console.error('Error loading play history page:', error);
        alert(`Error loading play history: ${error.message}`);
    }
}

async function loadPlayHistory(divWrapper) {
    let historyData;
    try {
        historyData = await getAllPlayRecords(currentUser.email);
    } catch (e) {
        if (DEV) console.error('Failed to get play records:', e);
        alert(`Failed to get play records: ${e.message}`);
        return;
    }

    const tbody = divWrapper.querySelector('tbody');
    tbody.innerHTML = ""; // Clear any existing content

    if (!historyData || historyData.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="fs-3 text-danger text-center">No Game Play History Found!</td>
            </tr>
        `;
    } else {
        historyData.forEach((record, index) => tbody.appendChild(buildOnePlayRecordView(record, index)));
    }

    // Event listener for Clear History button
    document.getElementById('clear-history').addEventListener('click', async () => {
        if (confirm('Are you sure you want to delete all game history?')) {
            try {
                await deleteAllPlayRecords(currentUser.email);
                tbody.innerHTML = `
                    <tr>
                        <td colspan="6" class="fs-3 text-danger text-center">No Play Records Found!</td>
                    </tr>
                `;
            } catch (e) {
                if (DEV) console.error('Failed to delete play records:', e);
                alert(`Failed to delete play records: ${e.message}`);
            }
        }
    });
}

function buildOnePlayRecordView(record, index) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td>${index + 1}</td>
        <td>${record.diceRoll || 'N/A'}</td>
        <td>${record.bet}</td>
        <td>${record.won}</td>
        <td>${record.balance}</td>
        <td>${new Date(record.timestamp).toLocaleString()}</td>
    `;
    return tr;
}
