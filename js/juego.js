
// =================================
// SWEETS - SWEET QUIZ
// =================================

// 1. PREGUNTAS DEL JUEGO

const questions = [
    {
        question: "¿Cuál es el ingrediente principal del merengue?",
        answers: ["Harina", "Claras de huevo", "Manteca", "Leche"],
        correct: 1
    },
    {
        question: "¿A qué temperatura se suele hornear un brownie?",
        answers: ["180 °C", "100 °C", "250 °C", "300 °C"],
        correct: 0
    },
    {
        question: "¿Qué ingrediente se utiliza para preparar caramelo?",
        answers: ["Sal", "Harina", "Azúcar", "Cacao"],
        correct: 2
    },
    {
        question: "¿Qué fruta se utiliza tradicionalmente en el lemon pie?",
        answers: ["Frutilla", "Limón", "Manzana", "Durazno"],
        correct: 1
    },
    {
        question: "¿Qué ingrediente ayuda a que un bizcochuelo crezca?",
        answers: ["Polvo de hornear", "Sal", "Aceite", "Chocolate"],
        correct: 0
    },
    {
        question: "¿Cuál es el ingrediente principal del chocolate?",
        answers: ["Vainilla", "Café", "Cacao", "Canela"],
        correct: 2
    }
];

// 2. VARIABLES DEL JUEGO

let currentQuestion = 0;
let score = 0;
let answerSelected = false;

// 3. SELECCIONAR ELEMENTOS DEL HTML

const questionNumber = document.getElementById("questionNumber");
const scoreDisplay = document.getElementById("scoreDisplay");
const progressBar = document.getElementById("progressBar");

const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const quizFeedback = document.getElementById("quizFeedback");

const nextButton = document.getElementById("nextButton");
const questionArea = document.getElementById("questionArea");
const quizResult = document.getElementById("quizResult");

const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");
const finalScore = document.getElementById("finalScore");

const restartButton = document.getElementById("restartButton");

// 4. MOSTRAR UNA PREGUNTA

function showQuestion() {

    answerSelected = false;

    const question = questions[currentQuestion];

    questionNumber.textContent =
        `Pregunta ${currentQuestion + 1} de ${questions.length}`;

    scoreDisplay.textContent = `Puntos: ${score}`;

    questionText.textContent = question.question;

    answerOptions.innerHTML = "";

    quizFeedback.textContent = "";

    nextButton.disabled = true;

    nextButton.textContent =
        currentQuestion === questions.length - 1
        ? "Ver resultado"
        : "Siguiente pregunta";

    questions[currentQuestion].answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.className = "answer-button";
        button.type = "button";
        button.textContent = answer;

        button.addEventListener("click", function() {
            checkAnswer(index, button);
        });

        answerOptions.appendChild(button);

    });

    updateProgress();

}

// 5. COMPROBAR LA RESPUESTA

function checkAnswer(selectedIndex, selectedButton) {

    if (answerSelected) {
        return;
    }

    answerSelected = true;

    const correctIndex = questions[currentQuestion].correct;

    const buttons = answerOptions.querySelectorAll(".answer-button");

    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === correctIndex) {
            button.classList.add("correct");
        }

    });

    if (selectedIndex === correctIndex) {

        score++;

        quizFeedback.textContent = "¡Correcto! ¡Muy bien! ♡";

        quizFeedback.style.color = "#56865c";

    } else {

        selectedButton.classList.add("incorrect");

        quizFeedback.textContent =
            `¡Casi! La respuesta correcta era: ${questions[currentQuestion].answers[correctIndex]}.`;

        quizFeedback.style.color = "#b77d86";

    }

    scoreDisplay.textContent = `Puntos: ${score}`;

    nextButton.disabled = false;

}

// 6. ACTUALIZAR LA BARRA DE PROGRESO

function updateProgress() {

    const progress = (currentQuestion / questions.length) * 100;

    progressBar.style.width = `${progress}%`;

    progressBar.setAttribute("aria-valuenow", progress);

}

// 7. PASAR A LA SIGUIENTE PREGUNTA

function nextQuestion() {

    if (!answerSelected) {
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

}

// 8. MOSTRAR EL RESULTADO FINAL

function showResult() {

    questionArea.hidden = true;
    quizResult.hidden = false;

    progressBar.style.width = "100%";
    progressBar.setAttribute("aria-valuenow", "100");

    finalScore.textContent =
        `Obtuviste ${score} de ${questions.length} puntos`;

    let message = "";
    let title = "";

    if (score === 6) {

        title = "¡Una estrella de la pastelería!";

        message = "¡Impresionante! Sabés muchísimo sobre el mundo dulce.";

    } else if (score >= 4) {

        title = "¡Muy buen trabajo!";

        message = "Tenés buenos conocimientos de pastelería. ¡Seguí así!";

    } else if (score >= 2) {

        title = "¡Vas por buen camino!";

        message = "Todavía hay cosas por aprender. ¡La práctica hace al maestro!";

    } else {

        title = "¡A seguir aprendiendo!";

        message = "Te invitamos a explorar nuestro recetario y volver a intentarlo.";

    }

    resultTitle.textContent = title;
    resultMessage.textContent = message;

    // SweetAlert2: ventana emergente con el resultado

    Swal.fire({
        title: title,
        text: `Tu puntaje fue ${score} de ${questions.length}.`,
        icon: score >= 4 ? "success" : "info",
        confirmButtonText: "¡Genial!",
        confirmButtonColor: "#b77d86"
    });

}

// 9. REINICIAR EL JUEGO

function restartGame() {

    currentQuestion = 0;
    score = 0;
    answerSelected = false;

    questionArea.hidden = false;
    quizResult.hidden = true;

    showQuestion();

    // SweetAlert2: mensaje de bienvenida

    Swal.fire({
        title: "¡Una nueva oportunidad!",
        text: "Volvé a poner a prueba tus conocimientos.",
        icon: "success",
        confirmButtonText: "¡Vamos!",
        confirmButtonColor: "#b77d86"
    });

}

// 10. CONECTAR LOS BOTONES

nextButton.addEventListener("click", nextQuestion);

restartButton.addEventListener("click", restartGame);

// 11. INICIAR EL JUEGO

showQuestion();
