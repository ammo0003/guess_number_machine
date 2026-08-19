const randomNumber = Math.floor(Math.random()*101);

console.log(randomNumber);

const userInput = document.querySelector('.user_input');

const feedback = document.querySelector('.feedback');

const guessButton = document.querySelector('.submit_button');

function checkGuess(){
    const guess = Number(userInput.value);
    if (guess > randomNumber){
        feedback.textContent = 'Too high, you loser';
    } else if (guess < randomNumber){
        feedback.textContent = 'Too low, how dare you';
    } else{
        feedback.textContent = 'CONGRATUFUCKENLATIONS'
    }
}

guessButton.addEventListener ('click',checkGuess);