let questionElement = document.getElementById('quize-question'); 
let answerButtons = document.getElementById('quize-answers'); 
let nextButton = document.getElementById('quize-next'); 
let totalSpan = document.getElementById('total-span'); 
console.log(nextButton)


let currentQuestinIndex = 0; 
let score = 0 ;

// function start quize 


function startQuize() {
    currentQuestinIndex = 0 ; 
    score = 0 ; 
    totalAnswers = 1; 
    nextButton.innerHTML = 'Next'; 
    showQuestion(); 
}


/// function showQuestion 

function showQuestion() {
    restStart() 
    let currentQuestion = questions[currentQuestinIndex]; 
    let questionNumber = currentQuestinIndex + 1; 
    questionElement.innerHTML = questionNumber + '. ' + currentQuestion.question; 
    /// total 
    totalSpan.innerHTML = 'total questions ' + totalAnswers + '/' + questions.length

    

    currentQuestion.answers.forEach(function(answer){
        const quizeBtn = document.createElement('button'); 
        quizeBtn.innerHTML = answer.text; 
        quizeBtn.classList.add('quize-btn'); 
        answerButtons.appendChild(quizeBtn); 
        if(answer.correct) {
            quizeBtn.dataset.correct = answer.correct ; 

        }
        quizeBtn.addEventListener('click' , selectAnswer); 
    })
}

function restStart() {
    nextButton.style.display = 'none' ; 
    while(answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild)
    }
}


function selectAnswer(e) {

    const selectedBtn = e.target ; 
    const isCorrect = selectedBtn.dataset.correct === 'true'; 
    totalAnswers ++ ;
    if( isCorrect ) {
        selectedBtn.classList.add('correct'); 
        score ++ ;
    }else {
        selectedBtn.classList.add('incorrect'); 
    }

    //// disable butons after clicking 

    Array.from(answerButtons.children).forEach(function(button){
        if(button.dataset.correct === 'true') {
            button.classList.add('correct'); 
            
        }
        button.disabled = true ; 

    }); 

    nextButton.style.display = 'block'; 

}

/// show score function 
function showScore(){
    restStart(); 
    questionElement.innerHTML = 'you scored ' + score + ' out of ' + questions.length  + ' !'; 
    nextButton.innerHTML = 'Play Again'; 
    nextButton.style.display = 'block'


}

/// handlenextbtn function 

function handleNextBtn(){
    currentQuestinIndex++; 
    if(currentQuestinIndex < questions.length) {
        showQuestion(); 
    }else {
        showScore(); 
    }

}




//// handle next button 
nextButton.addEventListener('click', function(){
    if(currentQuestinIndex < questions.length) {
        handleNextBtn(); 
    }else {
        startQuize(); 
    }
})

startQuize(); 