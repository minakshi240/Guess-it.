const userInput = document.querySelector('.user-input');
const form = document.querySelector('form');
const result = document.querySelector('.result');
const allGuesses = document.querySelector('.all-guesses');
const submitBtn = document.querySelector('.submit-btn');
const restartGameBtn = document.querySelector('.restart-game'); 


const allGuessesArray = [];

function a() {

     
let randomNumber = Math.round(Math.random() * 100);

form.addEventListener('submit', (e)=> {
    e.preventDefault();
    const userInputValue =parseInt(userInput.value) 
    if(userInputValue < randomNumber) {
        // console.log('too low');
        result.innerText = 'too low!';
    } else if (userInputValue > randomNumber) {
        //  console.log('too high');
        result.innerText = 'too high!';
    } else{
        // console.log('congratulations');
        result.innerText = 'You got it! Congratulations!';
        restartGameBtn.disabled = false;
        submitBtn.disabled = true; 
    }
    allGuessesArray.push(userInputValue);
    allGuesses.innerText = allGuessesArray.join(' ,');
    form.reset();
})

restartGameBtn.addEventListener('click', () => {
    allGuesses.innerText = '';
    result.innerText = '';
    restartGameBtn.disabled = true;
    submitBtn.disabled = false;
    randomNumber = Math.round(Math.random() * 100);


})

}

a(); 
