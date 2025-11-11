function ChristmasCountDown(){
    const christmasDate = new Date('December 25, 2025 00:00');
    const now = new Date();
    const diff = christmasDate - now;
    console.log(diff);

    const msInSec = 1000;
    const msInMinutes = 60 * 1000;
    const msInHours = 60 * 60 * 1000;
    const msInDays = 24 * 60 * 60 * 1000;

    const displayDay =Math.floor(diff/msInDays);
    document.querySelector('.days').textContent = displayDay;

    const displayHours = Math.floor((diff%msInDays)/msInHours);
    document.querySelector('.hours').textContent = displayHours;

    const displayMinutes = Math.floor((diff%msInHours) / msInMinutes);
    document.querySelector('.minutes').textContent = displayMinutes;

    const displaySeconds = Math.floor((diff%msInMinutes) / msInSec);
    document.querySelector('.seconds').textContent = displaySeconds;
    console.log(displayMinutes);

    if(diff <= 0){
        document.querySelector('.days').textContent = 0;
        document.querySelector('.hours').textContent = 0;
        document.querySelector('.minutes').textContent = 0;
        document.querySelector('.seconds').textContent = 0;
        clearInterval(timerID); 
        merryChrisrmas();
    }

}

let timerID = setInterval(ChristmasCountDown, 1000);

function merryChrisrmas(){
    const header = document.querySelector('h1');
    header.textContent = 'Merry Christmas! HO-HO-HO';
    header.classList.add('red');
}

const button = document.querySelector('#mybtn');
const audio = document.querySelector('.myAudio');
button.addEventListener('click', function(){

    if(audio.paused){
        audio.play();
    }
    else{
        audio.pause();
    }
    button.classList.toggle('pause');
})