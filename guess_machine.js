const randomNumber = Math.floor(Math.random()*101);

console.log(randomNumber);

const userInput = document.querySelector('.user_input');

const feedback = document.querySelector('.feedback');

const guessButton = document.querySelector('.submit_button');

const victorySound = document.querySelector('.victory');
const celebration = document.querySelector('.celebration');
const luke = document.querySelector ('.luke');
const numberCorrect = document.querySelector ('.number_correct');
const celebrationGif = document.querySelector('.celebration_gif');
const forceMessage = document.querySelector('.force_message');
const restart = document.querySelector('.restart');
const game = document.querySelector('.game');

function checkGuess(){
    const guess = Number(userInput.value);

    if (guess > randomNumber){

        feedback.textContent = 'Too high you guess your number, yes';

    } else if (guess < randomNumber){

        feedback.textContent = 'Too low, you never figure this out';

    } else{
        victorySound.play();
        game.classList.add('hidden');
        celebration.classList.add('active');
    }
}

guessButton.addEventListener ('click',checkGuess);

restart.addEventListener('click',()=>{
    location.reload();
});