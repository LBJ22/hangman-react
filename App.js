import { useSelector, useDispatch } from 'react-redux';
import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';

// importing the images
import image1 from './hangman-images/starting-image.jpg';
import image2 from './hangman-images/one-letter-wrong.jpg';
import image3 from './hangman-images/two-letters-wrong.jpg';
import image4 from './hangman-images/three-letters-wrong.jpg';
import image5 from './hangman-images/four-letters-wrong.jpg';
import image6 from './hangman-images/five-letters-wrong.jpg';
import image7 from './hangman-images/six-letters-wrong.jpg';
import image8 from './hangman-images/final-image.jpg';

// storing the images in an array
const imageArray = [
  image1,
  image2,
  image3,
  image4,
  image5,
  image6,
  image7,
  image8
];

// App module
function App () {

  // heading module
  const Heading = () => {
    return (
      <div className="heading">
        <h3>Hangman Game</h3>
        <p>Guess the European Capital City before it's too late!</p>
      </div>
    )
  }

  // main module with hangman and the word
  const Main = () => {

    const dispatch = useDispatch();
    const currentCapital = useSelector((state) => state.currentCapital);
    const numWrongGuesses = useSelector((state) => state.numWrongGuesses);
    const currentString = useSelector((state) => state.currentString);
    const numLettersLeft = useSelector((state) => state.numLettersLeft);

    let items = currentString.split('').map((char, index) => <p className="letterContainer" key={index}>{char}</p>);

    if (numLettersLeft === 0) {
      alert('Congratulations, you found the word! Click new word to start again');
    }
    if (numWrongGuesses === 7) {
      alert('Too many wrong guesses! The correct answer was ' + currentCapital);
    }

    return (
      <div className="mainContainer">
        <img src={imageArray[numWrongGuesses]} alt="hangman" width="200px" />
        <div className="wordContainer">
          {items}
        </div>
      </div>
    )
  }

  // buttons container with the alphabet and new word buttons
  const Alphabet = () => {

    const dispatch = useDispatch();
    const currentCapital = useSelector((state) => state.currentCapital);
    const numWrongGuesses = useSelector((state) => state.thingies);
    const numLettersLeft = useSelector((state) => state.numLettersLeft);
    const currentString = useSelector((state) => state.currentString);

    // setting the internal state for the classes of each button
    const [clickedBooleans, changeBoolean] = useState([
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ]);

    // handle click function
    const handleClick = (id) => {
      let index = parseInt(id);
      if (!clickedBooleans[index]) {

        let newArray = [...clickedBooleans];
        newArray[index] = true;
        changeBoolean(newArray);

        let baseCharCode = 65;
        if (currentCapital.indexOf(String.fromCharCode(baseCharCode + index)) >= 0) {

          // find all the indeces
          let indeces = [];
          for (let i = 0; i < currentCapital.length; i++) {
            if (currentCapital[i] === String.fromCharCode(baseCharCode + index)) {
              indeces.push(i);
            }
          }

          // if correct guess - dispatch the letter
          dispatch({
            type : 'CORRECT_GUESS',
            indeces : indeces,
            character : String.fromCharCode(baseCharCode + index)
          });
        } else {
          dispatch({
            type : 'WRONG_GUESS'
          });
        }
      }
    }

    // handle new word function
    const handleNewWord = () => {
      changeBoolean([
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false
      ]);
      dispatch({
        type : 'NEW_WORD'
      });
    }

    return (
      <div className="buttonsContainer">
        <div className="alphabetContainer">
          <div className="alphabetButton" id="0" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[0] ? '0' : '1'}} >A</div>
          <div className="alphabetButton" id="1" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[1] ? '0' : '1'}} >B</div>
          <div className="alphabetButton" id="2" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[2] ? '0' : '1'}} >C</div>
          <div className="alphabetButton" id="3" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[3] ? '0' : '1'}} >D</div>
          <div className="alphabetButton" id="4" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[4] ? '0' : '1'}} >E</div>
          <div className="alphabetButton" id="5" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[5] ? '0' : '1'}} >F</div>
          <div className="alphabetButton" id="6" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[6] ? '0' : '1'}} >G</div>
          <div className="alphabetButton" id="7" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[7] ? '0' : '1'}} >H</div>
          <div className="alphabetButton" id="8" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[8] ? '0' : '1'}} >I</div>
          <div className="alphabetButton" id="9" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[9] ? '0' : '1'}} >J</div>
          <div className="alphabetButton" id="10" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[10] ? '0' : '1'}} >K</div>
          <div className="alphabetButton" id="11" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[11] ? '0' : '1'}} >L</div>
          <div className="alphabetButton" id="12" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[12] ? '0' : '1'}} >M</div>
          <div className="alphabetButton" id="13" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[13] ? '0' : '1'}} >N</div>
          <div className="alphabetButton" id="14" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[14] ? '0' : '1'}} >O</div>
          <div className="alphabetButton" id="15" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[15] ? '0' : '1'}} >P</div>
          <div className="alphabetButton" id="16" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[16] ? '0' : '1'}} >Q</div>
          <div className="alphabetButton" id="17" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[17] ? '0' : '1'}} >R</div>
          <div className="alphabetButton" id="18" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[18] ? '0' : '1'}} >S</div>
          <div className="alphabetButton" id="19" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[19] ? '0' : '1'}} >T</div>
          <div className="alphabetButton" id="20" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[20] ? '0' : '1'}} >U</div>
          <div className="alphabetButton" id="21" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[21] ? '0' : '1'}} >V</div>
          <div className="alphabetButton" id="22" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[22] ? '0' : '1'}} >W</div>
          <div className="alphabetButton" id="23" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[23] ? '0' : '1'}} >X</div>
          <div className="alphabetButton" id="24" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[24] ? '0' : '1'}} >Y</div>
          <div className="alphabetButton" id="25" onClick={(e) => handleClick(e.target.id)} style={{opacity : clickedBooleans[25] ? '0' : '1'}} >Z</div>
        </div>
        <button className="newWordButton"
        onClick={handleNewWord}
        style={{backgroundColor : numWrongGuesses === 7 ? '#31f8b7' : numLettersLeft === 0 ? '#31f8b7' : '#efefef'}}>New Word</button>
      </div>

    )
  }

  return (
    <div className="App">
      <Heading />
      <Main />
      <Alphabet />
    </div>
  )

}

export default App;