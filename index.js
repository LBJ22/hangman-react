import { createStore } from 'redux';

// defining array of all the available words
const capitalCities = [
    'OSLO',
    'STOCKHOLM',
    'HELSINKI',
    'LONDON',
    'COPENHAGEN',
    'DUBLIN',
    'REYKJAVIK',
    'PARIS',
    'BRUSSELS',
    'AMSTERDAM',
    'BERLIN',
    'WARSAW',
    'TALLINN',
    'RIGA',
    'VILNIUS',
    'MADRID',
    'LISBON',
    'BERN',
    'ROME',
    'VIENNA',
    'PRAGUE',
    'BUDAPEST',
    'MINSK',
    'KIEV',
    'BRATISLAVA',
    'LJUBLJANA',
    'ZAGREB',
    'SARAJEVO',
    'BELGRADE',
    'TIRANA',
    'SKOPJE',
    'SOFIA',
    'BUCHAREST',
    'ATHENS',
    'CHISINAU'
];

// what we will need in the store:
/*
- the current capital city being guessed
- the current string of letters that has been guessed - will start as empty string
- the count of the number of letters left to guess - once this hits zero alert
    user that they have guessed correctly
- the letters will then be split and mapped into seperate p elements
- the count of the number of wrong guesses
*/

let firstCapital = capitalCities[Math.floor(Math.random() * capitalCities.length)];
let firstString = ' ';
for (let i = 0; i < firstCapital.length-1; i++) {
    firstString += ' ';
}


const initialState = {
    currentCapital : firstCapital,
    currentString : firstString,
    numLettersLeft : firstCapital.length,
    numWrongGuesses : 0
};

const reducerFn = (state=initialState, action) => {
    switch(action.type) {
        case 'CORRECT_GUESS':
            let updatedString = state.currentString.split('');
            action.indeces.forEach((index) => updatedString[index] = action.character);
            updatedString = updatedString.join('');
            return {
                ...state,
                currentString : updatedString,
                numLettersLeft : state.numLettersLeft - action.indeces.length
            };
        case 'WRONG_GUESS':
            return {
                ...state,
                numWrongGuesses : state.numWrongGuesses + 1
            };
        case 'NEW_WORD':
            let newCapital = capitalCities[Math.floor(Math.random() * capitalCities.length)];
            let newString = ' ';
            for (let i = 0; i < newCapital.length-1; i++) {
                newString += ' ';
            }   
            return {
                currentCapital : newCapital,
                currentString : newString,
                numLettersLeft : newCapital.length,
                numWrongGuesses : 0
            };
        default:
            return state;
    }
}

const store = createStore(reducerFn);

export default store;