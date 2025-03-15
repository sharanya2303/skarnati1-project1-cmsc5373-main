import { DEV } from '../model/constant.js';
import { getRandomNumber, playDiceRollGame, setDice, 
        getBalance, setBalance, getMessage,
        setMessage } from '../model/dice_roll.js';
import { changeStateOfButtons, displayKey, displayDice,
        updateBalanceDisplay, updateGameView, resetBoard } from '../view/home_page.js';
import { currentUser } from './firebase_auth.js';
import { addDiceRollGameRecord, getUserGameState } from './firestore_controller.js';

export function onClickPlayGame(e) {
    e.preventDefault();

    const odd = document.getElementById('odd').checked;
    const even = document.getElementById('even').checked;
    const betAmount = parseInt(document.getElementById('bet-amount-odd-even').value) || 0;
    const rangeBetAmount = parseInt(document.getElementById('bet-amount-range').value) || 0;

    const onetwo = document.getElementById('1-2').checked;
    const threefour = document.getElementById('3-4').checked;
    const fivesix = document.getElementById('5-6').checked;

    let playHistory = playDiceRollGame(odd, even, betAmount, rangeBetAmount, onetwo, threefour, fivesix);
    displayDice();
    updateGameView(getBalance(), getMessage());
    changeStateOfButtons(true);

    if (currentUser) {
        savePlayRecord(playHistory);
    } else {
        console.error('User not authenticated.');
    }
}

async function savePlayRecord(data) {
    if (!currentUser) {
        console.error('User not authenticated.');
        return;
    }

    const email = currentUser.email;
    const bet = data[0];
    const won = data[1];
    const balance = data[2];
    const timestamp = Date.now(); 

    const playRecord = { email, bet, won, balance, timestamp };
    const playButton = document.getElementById('play-button');
    playButton.textContent = 'Wait...';

    try {
        await addDiceRollGameRecord(playRecord);
    } catch (e) {
        if (DEV) console.log('Error saving game record:', e);
        alert(`Failed to save: ${e.message}`);
    }

    playButton.textContent = 'Play';
}

export function onClickNewGame() {
    changeStateOfButtons(false); // Enable all buttons again
    setDice(getRandomNumber());
    setMessage('');
    loadBalance();
    resetBoard();
    displayKey();
}

export async function loadBalance() {
    if (!currentUser) {
        console.log("User not authenticated.");
        return; 
    }

    try {
        const userGameState = await getUserGameState(currentUser.email);
        if (userGameState && userGameState.balance !== undefined) {
            setBalance(userGameState.balance); 
        } else {
            console.log("No balance found for user.");
            setBalance(100); // Default balance
        }
        updateBalanceDisplay();
    } catch (e) {
        console.log("Error loading game state:", e);
    } 
}

export function checkBetSelection() {
    const playbtn = document.getElementById('play-button');
    const oeBetAmnt = parseInt(document.getElementById('bet-amount-odd-even').value) || 0;
    const rangeBetAmnt = parseInt(document.getElementById('bet-amount-range').value) || 0;

    playbtn.disabled = oeBetAmnt <= 0 && rangeBetAmnt <= 0;
}
