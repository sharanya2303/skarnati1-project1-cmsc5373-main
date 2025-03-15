let balance = 100;
let dice = getRandomNumber();   //Creating new dice 
let message = '';


export function getRandomNumber() {
    return Math.floor(Math.random() * 6) + 1;
}

export function getDice() {
    return dice;
}

export function setDice(newVal){
    dice = newVal;
}

export function getBalance() {
    return balance;
}

export function setBalance(newBal) {
    balance = newBal;
}

export function getMessage() {
    return message;
}

export function setMessage(newMsg) {
    message = newMsg;
}

export function playDiceRollGame(odd, even, betAmount, rangeBetAmount,
    onetwo, threefour, fivesix) {

    let winnings; 
    let total_bet_amnt = 0;
    let total_won = 0;
    let temp_bal = getBalance();
    let temp_msg = '';

    total_bet_amnt = betAmount + rangeBetAmount;

    if (betAmount > 0 && (odd || even)) {
        const isEven = dice % 2 === 0;  //Checking if dice is even.

        if ((isEven && even) || (!isEven && odd)) {
            //If dice is even and even is selected or
            //If dice is not even(odd) and odd is selected.
            winnings = betAmount * 2;
            temp_bal += winnings;
            setBalance(temp_bal);
            total_won += winnings;
            temp_msg += `You won $${winnings} on ${isEven ? 'even' : 'odd'}.\n`;
        } else {
            temp_bal -= betAmount;
            setBalance(temp_bal);
            total_won -= betAmount;
            temp_msg +=`You lost $${betAmount} on ${isEven ? 'odd' : 'even'}.\n`;
        }
    } else {
        temp_msg += `No bet on Odd/Even.\n`;
    }
    

    if (rangeBetAmount > 0 && (onetwo || threefour || fivesix)) {
        let isRangeWin = false;

        if (onetwo && (dice === 1 || dice === 2)) {
            isRangeWin = true;
        } else if (threefour && (dice === 3 || dice === 4)) {
            isRangeWin = true;
        } else if (fivesix && (dice === 5 || dice === 6)) {
            isRangeWin = true;
        }

        if (isRangeWin) {
            const winnings = rangeBetAmount * 3;
            temp_bal += winnings;
            setBalance(temp_bal);
            total_won += winnings;
            temp_msg += `You won $${winnings} on range ${onetwo ? '1-2' : threefour ? '3-4' : '5-6'}.\n`;
        } else {
            temp_bal -= rangeBetAmount;
            setBalance(temp_bal);
            total_won -= rangeBetAmount;
            temp_msg += ` You lost $${rangeBetAmount} on range ${onetwo ? '1-2' : threefour ? '3-4' : '5-6'}.\n`;
        } 
    }
    else{
        temp_msg += `No bet on range.\n`;
    }
    setMessage(temp_msg);

    return [total_bet_amnt, total_won, getBalance()];
}