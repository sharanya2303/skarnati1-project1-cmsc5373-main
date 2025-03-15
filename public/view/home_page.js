import { currentUser } from "../controller/firebase_auth.js";
import { loadBalance, checkBetSelection, 
        onClickNewGame, onClickPlayGame } from "../controller/home_controller.js";
import { getBalance, setBalance, 
        getDice, } from "../model/dice_roll.js";
import { root } from "./elements.js";
import { protectedView } from "./protected_view.js";

export async function homePageView() {
    if(!currentUser){
        root.innerHTML= await protectedView();
        return;
    }

    const response = await fetch('/view/templates/home_page_template.html',
        {cache: 'no-store'});
    const divWrapper = document.createElement('div');
    divWrapper.innerHTML = await response.text();
    divWrapper.classList.add('m-4', 'p-4');
    
    root.innerHTML = '';
    root.appendChild(divWrapper);

    initGame();
}

export async function initGame() {
    updateBalanceDisplay();

    const playbtn = document.getElementById('play-button');
    playbtn.addEventListener('click', onClickPlayGame);
    playbtn.disabled = true;

    const newbtn = document.getElementById('new-game-button');
    newbtn.addEventListener('click', onClickNewGame);
    newbtn.disabled = true;

    document.getElementById('show-key').addEventListener('change', displayKey);
    
    //To determine whether play button should be enabled.
    document.getElementById('bet-amount-odd-even').addEventListener('change', checkBetSelection);
    document.getElementById('bet-amount-range').addEventListener('change', checkBetSelection);

    await loadBalance();
}

export function changeStateOfButtons(flag) {
    const elementIds = [
        'odd', 'even', 'bet-amount-odd-even',
        '1-2', '3-4', '5-6', 'bet-amount-range', 'play-button'
    ];
    if(flag){
        document.getElementById('new-game-button').disabled = false;
    }

    elementIds.forEach(id => {
        document.getElementById(id).disabled = flag;
    });
}

export function updateBalanceDisplay() {
    document.getElementById('balance').textContent = getBalance();
}

export function updateGameView(newBalance, message) {
    document.getElementById('balance').textContent = newBalance;
    setBalance(newBalance);
    document.getElementById('result').textContent = message;
    /* Disablng the play button as soon as it is clicked.
    So that the user can only play once and then have to click new game. */
    document.getElementById('play-button').disabled = true;
}

export function displayKey() {
    const showKeyBox = document.getElementById('show-key');
    const diceDisp = document.getElementById('dice-disp');
    if (showKeyBox.checked) {
        diceDisp.textContent = `Game Key: ${getDice()}`; 
    } 
    else{
        diceDisp.textContent = ``;
    }
}

export function displayDice(){
    document.getElementById('dice-disp-end').textContent = getDice();
}

export function resetBoard() {
    document.getElementById('dice-disp-end').textContent = `?`;

    document.getElementById('odd').checked = true;
    document.getElementById('1-2').checked = true;

    document.getElementById('bet-amount-odd-even').value = '0';
    document.getElementById('bet-amount-range').value = '0';

    document.getElementById('result').textContent = 'Choose bet(s) and <br> [PLAY]';
    
    initGame();
}