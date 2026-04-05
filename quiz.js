// ==========================
// SIMULADOR DE INGRESO
// ==========================

// Preguntas
const questions = [
    // === RAZONAMIENTO MATEMÁTICO ===
    { 
        id: 1, 
        block: 'RAZONAMIENTO MATEMÁTICO', 
        text: 'La siguiente tabla muestra la temperatura, en grados Fahrenheit, durante una semana en una ciudad. Si p representa la mediana de las temperaturas, q la temperatura más frecuente, y r la temperatura promedio, ¿cuál de las siguientes opciones presenta el orden correcto de p, q y r?', 
        image: 'imagenes/PREGUNTA_1_TABLA.png', 
        imageStyle: 'max-width: 300px;', 
        options: ['a) r < p < q', 'b) r < q < p', 'c) p < q < r', 'd) p = q = r'], 
        answer: 'a' 
    },
    { 
        id: 2, 
        block: 'RAZONAMIENTO MATEMÁTICO', 
        text: 'Un vendedor recibe por comisión k por ciento del precio vendido por carro. ¿Cuál de los siguientes representa la comisión en dólares de dos carros que fueron vendidos a $14.000 cada uno?', 
        options: [
            'a) 7.000k', 
            'b) 28.000k', 
            'c) 280k', 
            'd) \\( \\frac{14.000}{100 + 2k} \\)'
        ], 
        answer: 'c' 
    },
    { 
        id: 3, 
        block: 'RAZONAMIENTO MATEMÁTICO', 
        text: '¿Qué parte de \\( (1+\\frac{1}{2})(1+\\frac{1}{3})(1+\\frac{1}{4}) \\) es \\( (1-\\frac{1}{2})(1-\\frac{1}{3})(1-\\frac{1}{4}) \\)?', 
        options: ['a) La décima parte', 'b) La octava parte', 'c) La quinta parte', 'd) La mitad'], 
        answer: 'a' 
    },
    { 
        id: 4, 
        block: 'RAZONAMIENTO MATEMÁTICO', 
        text: 'En un sistema de coordenadas rectangulares, el centro de un círculo tiene coordenadas (5 ; 12) y el punto (0 ; 0) es tangente al círculo. ¿Cuál es el radio del círculo?', 
        options: ['a) 12', 'b) 11', 'c) 5', 'd) 13'], 
        answer: 'd' 
    },
    { 
        id: 5, 
        block: 'RAZONAMIENTO MATEMÁTICO', 
        text: 'Juan le dice a Pedro: dame $18 y así tendré el doble del dinero que tienes. Pedro le contesta: mejor sería que tú me des $15 y así tendremos, los dos, igual cantidad. ¿Cuánto dinero tenía Pedro?', 
        options: ['a) $42', 'b) $84', 'c) $114', 'd) $198'], 
        answer: 'b' 
    },
    { 
        id: 6, 
        block: 'RAZONAMIENTO MATEMÁTICO', 
        text: 'Si \\( f(x) = 5x^2 - 2x + 8 \\) y \\( g(x) = 6x - 4 \\). ¿Cuál es \\( g(f(x)) \\)?', 
        options: ['a) \\( 11x^2 + 4x + 4 \\)', 'b) \\( 11x^2 - 12x + 44 \\)', 'c) \\( 18x^3 - 8x + 32 \\)', 'd) \\( 30x^2 - 12x + 44 \\)'], 
        answer: 'd' 
    },
    { 
        id: 7, 
        block: 'RAZONAMIENTO MATEMÁTICO', 
        text: 'A Juan y a su esposa les pagan en diferentes fechas; a Juan cada 18 días y a su esposa cada 15 días. Si el día de hoy coincidieron, ¿cuántos días deben transcurrir para que vuelvan a coincidir?', 
        options: ['a) 15', 'b) 45', 'c) 90', 'd) 30'], 
        answer: 'c' 
    },
    { 
        id: 8, 
        block: 'RAZONAMIENTO MATEMÁTICO', 
        text: 'En una preparatoria el club de Matemáticas tiene 15 miembros y el club de Ciencias tiene 12 miembros. Si en total, 13 estudiantes pertenecen ya sea solamente a Matemáticas o solamente a Ciencias, ¿cuántos estudiantes pertenecen a ambos clubes?', 
        options: ['a) 2', 'b) 7', 'c) 6', 'd) 12'], 
        answer: 'b' 
    },
    
    // === APTITUD ESPACIAL ===
    { 
        id: 9, 
        block: 'APTITUD ESPACIAL', 
        text: 'La siguiente es la figura original:', 
        image: 'imagenes/PREGUNTA_9_ORIGINAL.png', 
        imageStyle: 'max-width: 250px;', 
        textAfterImage: 'De las cuatro opciones que tenemos a continuación, escoja la que corresponda a una rotación de 135° en sentido horario sobre la figura original:',
        imageOptions: 'imagenes/PREGUNTA_9_OPCIONES.png',
        imageOptionsStyle: 'max-width: 600px;',
        options: ['a) 4', 'b) 1', 'c) 3', 'd) 2'], 
        answer: 'd' 
    },
    { 
        id: 10, 
        block: 'APTITUD ESPACIAL', 
        text: 'Al juntar correctamente las tres piezas, r, s y t del rompecabezas:', 
        image: 'imagenes/PREGUNTA_10_PIEZAS.png', 
        imageStyle: 'max-width: 450px;', 
        textAfterImage: 'Se formará una de las cuatro opciones siguientes. Ten en cuenta que el lado marcado con una r debe tocar a la otra r, lo mismo para s y para t. Elige la opción correcta.', 
        imageOptions: 'imagenes/PREGUNTA_10_OPCIONES.png', 
        imageOptionsStyle: 'max-width: 600px;',
        options: ['a) Opción 1', 'b) Opción 2', 'c) Opción 3', 'd) Opción 4'], 
        answer: 'c' 
    },
    { 
        id: 11, 
        block: 'APTITUD ESPACIAL', 
        text: '¿Cuál de las cuatro opciones reemplaza al signo de interrogación?', 
        image: 'imagenes/PREGUNTA_11_SECUENCIA.png', 
        imageStyle: 'max-width: 600px;',
        options: ['a) Opción 1', 'b) Opción 2', 'c) Opción 3', 'd) Opción 4'], 
        answer: 'a' 
    },
    { 
        id: 12, 
        block: 'APTITUD ESPACIAL', 
        text: 'En la siguiente matriz, indique cuál es la opción que la completa.', 
        image: 'imagenes/PREGUNTA_12_MATRIZ.png', 
        imageStyle: 'max-width: 300px;',
        options: ['a) Opción 1', 'b) Opción 2', 'c) Opción 3', 'd) Opción 4'], 
        answer: 'b' 
    },
    { 
        id: 13, 
        block: 'APTITUD ESPACIAL', 
        text: 'Indique qué figura no guarda relación con las demás:', 
        imageOptions: 'imagenes/PREGUNTA_13_OPCIONES.png', 
        imageOptionsStyle: 'max-width: 500px;',
        options: ['a) Opción 1', 'b) Opción 2', 'c) Opción 3', 'd) Opción 4'], 
        answer: 'c' 
    },

    // === APTITUD VERBAL ===
    { 
        id: 14, 
        block: 'APTITUD VERBAL', 
        text: 'En el siguiente ítem, usted deberá escoger la palabra con significado más similar a la escrita con letras mayúsculas.<p><strong>LEGAR</strong></p>', 
        options: ['a) Testar', 'b) Rentar', 'c) Catar', 'd) Permitir'], 
        answer: 'a' 
    },
    { 
        id: 15, 
        block: 'APTITUD VERBAL', 
        text: 'En el siguiente ítem, usted deberá elegir la palabra de significado más opuesto a la escrita con letras mayúsculas.<p><strong>ENERVADO</strong></p>', 
        options: ['a) Laxo', 'b) Sentado', 'c) Apacible', 'd) Distraído'], 
        answer: 'c' 
    },
    { 
        id: 16, 
        block: 'APTITUD VERBAL', 
        text: 'En el siguiente ítem escoja la opción cuyo significado sea ajeno (diferente) al campo de significación común a las demás palabras y a la escrita en letras mayúsculas (que no comparta relación semántica).<p><strong>ESTILO</strong></p>', 
        options: ['a) Hablar', 'b) Escribir', 'c) Oratoria', 'd) Gramática'], 
        answer: 'd' 
    },
    { 
        id: 17, 
        block: 'APTITUD VERBAL', 
        text: 'El siguiente enunciado tiene dos espacios en blanco. Cada espacio indica que se ha omitido una palabra. Debajo del enunciado hay cuatro opciones. Seleccione la opción que, al insertarse en el enunciado, complete mejor su significado.<p>La televisión aumenta _________ el fútbol, pero a la vez _________ la asistencia a los estadios donde se juega ese deporte.</p>', 
        options: ['a) el entusiasmo por – fomenta', 'b) el interés por – disminuye', 'c) la apatía por – desalienta', 'd) el fanatismo por – estimula'], 
        answer: 'b' 
    },
    { 
        id: 18, 
        block: 'APTITUD VERBAL', 
        text: 'En el siguiente ejercicio, seleccione la alternativa que establezca la misma relación que hay entre las dos primeras palabras escritas con mayúsculas.<p><strong>ARTÍCULO es a CONSTITUCIÓN como …</strong></p>', 
        options: ['a) idea es a libro', 'b) párrafo es a texto', 'c) versículo es a biblia', 'd) estrofa es a poema'], 
        answer: 'c' 
    },
    { 
        id: 19, 
        block: 'APTITUD VERBAL', 
        text: 'A continuación, usted encontrará un fragmento de un texto poético, lea el texto y responda a la pregunta planteada de acuerdo con lo expresado en dicho texto.<br><br><em>“Coged de vuestra alegre primavera<br>el dulce fruto antes que el tiempo<br>airado cubra de nieve la hermosa cumbre”</em><br><br>¿Qué sentido tiene la palabra “nieve” en el texto?', 
        options: ['a) Frialdad', 'b) Hielo', 'c) Senectud', 'd) Decadencia'], 
        answer: 'c' 
    },
    { 
        id: 20, 
        block: 'APTITUD VERBAL', 
        text: 'El siguiente enunciado tiene tres espacios en blanco. Cada espacio indica que se ha omitido un conector lógico. Debajo del enunciado hay cuatro opciones. Seleccione la opción que, al insertarse en el enunciado, complete mejor su significado.<p>La música, ____ no ser reconocida, era contagiosa; los ritmos ____ los tambores ___ flautas, hacían bailar aún a los más tímidos.</p>', 
        options: ['a) pese a – de – y', 'b) no obstante – sin – y', 'c) Para – en – hasta', 'd) por – de – o'], 
        answer: 'a' 
    }
];

// Variables globales
let currentQuestionIndex = 0;
let timerInterval;
const totalTime = 24 * 60; // 24 minutos
let timeRemaining = totalTime;
let userAnswers = {};
let flaggedQuestions = new Set();
let isQuizSubmitted = false;
let isQuizActive = false;

function startQuiz() {
    const email = window.currentUser ? window.currentUser.email : null;
    if (!email) {
        alert("Error: No se ha podido identificar al usuario. Por favor, inicie sesión de nuevo.");
        return;
    }

    // Verificar intentos antes de empezar
    const isAdmin = email === "sebastian.neto@593teveoenlau.ec";
    let attempts = localStorage.getItem(`attempts_${email}`) || 0;
    
    if (!isAdmin && attempts >= 2) {
      alert("Ya alcanzaste el límite de 2 intentos. Se cerrará tu sesión.");
      logoutAndReload(); // Llama a la función para cerrar sesión y recargar
      return;
    }

    if (typeof registerAttempt === 'function') {
        registerAttempt();
    } else {
        console.error("La función registerAttempt no está definida.");
        return;
    }

    isQuizActive = true;
    currentQuestionIndex = 0;
    timeRemaining = totalTime;
    userAnswers = {};
    flaggedQuestions.clear();
    isQuizSubmitted = false;
    document.getElementById('intro-page-container').style.display = 'none';
    document.getElementById('quiz-page').style.display = 'flex';
    renderQuiz();
    startTimer();
    saveProgress();
}

function renderQuiz() {
    renderNavigation();
    renderQuestion(currentQuestionIndex);
    if (window.MathJax) {
        window.MathJax.typeset();
    }
}

function renderNavigation() {
    document.getElementById('math-nav-buttons').innerHTML = '';
    document.getElementById('spatial-nav-buttons').innerHTML = '';
    document.getElementById('verbal-nav-buttons').innerHTML = '';
    questions.forEach((q, index) => {
        const button = document.createElement('button');
        button.textContent = q.id;
        button.onclick = () => {
            renderQuestion(index);
            saveProgress(); 
        };
        const blockContainerId = 
            q.block.includes('MATEMÁTICO') ? 'math-nav-buttons' :
            q.block.includes('ESPACIAL') ? 'spatial-nav-buttons' :
            'verbal-nav-buttons';
        if (userAnswers[q.id]) button.classList.add('answered');
        if (flaggedQuestions.has(q.id)) button.classList.add('flagged');
        if (index === currentQuestionIndex) button.classList.add('active');
        document.getElementById(blockContainerId).appendChild(button);
    });
}

function renderQuestion(index) {
    currentQuestionIndex = index;
    const container = document.getElementById('question-container');
    container.innerHTML = '';
    const q = questions[index];
    document.getElementById('section-title').textContent = q.block;
    const questionDiv = document.createElement('div');
    questionDiv.className = 'question active';

    let html = `<h3>Pregunta ${q.id}.</h3><p>${q.text}</p>`;

    if (q.image) {
        const style = q.imageStyle || '';
        html += `<div class="image-container"><img src="${q.image}" alt="Imagen para el ejercicio ${q.id}" style="${style}"></div>`;
    }

    if (q.textAfterImage) {
        html += `<p>${q.textAfterImage}</p>`;
    }
    
    if (q.imageOptions) {
        const style = q.imageOptionsStyle || '';
        html += `<div class="image-container"><img src="${q.imageOptions}" alt="Opciones visuales para ${q.id}" style="${style}"></div>`;
    }

    html += '<div class="options">';

    if (q.optionImages) {
        const containerClass = 'image-options-container';
        html += `<div class="${containerClass}">`;
        q.options.forEach((option, i) => {
            const optionValue = String.fromCharCode(97 + i); 
            const checked = userAnswers[q.id] === optionValue ? 'checked' : '';
            html += `
                <label class="image-option-label">
                    <input type="radio" name="q${q.id}" value="${optionValue}" ${checked} onclick="handleOptionClick(${q.id}, this)">
                    <span>${option}</span>
                    <img src="${q.optionImages[i]}" alt="Opción ${optionValue}">
                </label>
            `;
        });
        html += `</div>`;
    } 
    else {
        q.options.forEach((option, i) => {
            const optionValue = option.charAt(0).toLowerCase();
            const checked = userAnswers[q.id] === optionValue ? 'checked' : '';
            html += `
                <label>
                    <input type="radio" name="q${q.id}" value="${optionValue}" ${checked} onclick="handleOptionClick(${q.id}, this)">
                    ${option}
                </label>
            `;
        });
    }
    html += '</div>'; 
    
    questionDiv.innerHTML = html;
    container.appendChild(questionDiv);
    
    if (window.MathJax) {
        window.MathJax.typesetPromise([questionDiv]).catch(function (err) {
            console.log('MathJax error: ' + err.message);
        });
    }

    updateNavigationButtons();
}

function handleOptionClick(questionId, element) {
    userAnswers[questionId] = element.value;
    saveProgress(); 
    renderNavigation();
}

function updateNavigationButtons() {
    document.getElementById('next-btn').style.display = currentQuestionIndex === questions.length - 1 ? 'none' : 'block';
    document.getElementById('prev-btn').style.display = currentQuestionIndex === 0 ? 'none' : 'block';
    const flagBtn = document.getElementById('flag-btn');
    if (flaggedQuestions.has(questions[currentQuestionIndex].id)) {
        flagBtn.style.backgroundColor = '#ffc107';
    } else {
        flagBtn.style.backgroundColor = '#6c757d';
    }
    renderNavigation();
}

function toggleFlaggedQuestion() {
    const currentId = questions[currentQuestionIndex].id;
    if (flaggedQuestions.has(currentId)) {
        flaggedQuestions.delete(currentId);
    } else {
        flaggedQuestions.add(currentId);
    }
    saveProgress();
    updateNavigationButtons();
}

function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        renderQuestion(currentQuestionIndex + 1);
        saveProgress();
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        renderQuestion(currentQuestionIndex - 1);
        saveProgress();
    }
}

function startTimer() {
    timerInterval = setInterval(() => {
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            submitQuiz();
            return;
        }
        timeRemaining--;
        const minutes = Math.floor(timeRemaining / 60);
        const seconds = timeRemaining % 60;
        document.getElementById('timer').textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        if (timeRemaining % 5 === 0) {
            saveProgress();
        }
    }, 1000);
}

function submitQuiz() {
    if (isQuizSubmitted) return; 
    clearInterval(timerInterval);
    isQuizSubmitted = true;
    isQuizActive = false; 
    localStorage.removeItem("quizState"); 
    
    document.getElementById('quiz-page').style.display = 'none';
    document.getElementById('results-page').style.display = 'flex';
    displayResultsPage();
}

function calculateResults() {
    let correctAnswers = 0;
    questions.forEach(q => {
        if (userAnswers[q.id] === q.answer) {
            correctAnswers++;
        }
    });
    return { correctAnswers, totalQuestions: questions.length };
}

function displayResultsPage() {
    const existingAdjustedScore = document.querySelector('.adjusted-score-display');
    if (existingAdjustedScore) {
        existingAdjustedScore.remove();
    }
    const results = calculateResults();
    const resultsScoreEl = document.querySelector('.results-score');
    resultsScoreEl.textContent = `Aciertos: ${results.correctAnswers} / ${results.totalQuestions} (${(results.correctAnswers / results.totalQuestions * 100).toFixed(1)}%)`;
    const baseScore = 425;
    const variableScore = 575;
    const pointsPerAnswer = variableScore / results.totalQuestions;
    const finalScore = Math.round(baseScore + (results.correctAnswers * pointsPerAnswer));
    
    sendResultsEmail(results, finalScore);

    const adjustedScoreEl = document.createElement('p');
    adjustedScoreEl.className = 'results-score adjusted-score-display';
    adjustedScoreEl.style.marginTop = '15px';
    adjustedScoreEl.style.fontSize = '2.8em';
    adjustedScoreEl.innerHTML = `Puntuación Final: <strong style="color: var(--accent-color);">${finalScore} / 1000</strong>`;
    resultsScoreEl.parentNode.insertBefore(adjustedScoreEl, resultsScoreEl.nextSibling);
    const resultsContent = document.getElementById('results-content');
    resultsContent.innerHTML = '';
    questions.forEach(q => {
        const userAnswer = userAnswers[q.id];
        const isCorrect = userAnswer === q.answer;
        const block = document.createElement('div');
        block.className = 'results-question-block';
        
        let html = `<h4>Pregunta ${q.id}. ${q.block}</h4><p>${q.text}</p>`;
        
        if (q.image) {
            const style = q.imageStyle || '';
            html += `<div class="image-container"><img src="${q.image}" alt="Imagen para el ejercicio ${q.id}" style="${style}"></div>`;
        }
        if (q.textAfterImage) {
            html += `<p>${q.textAfterImage}</p>`;
        }
        if (q.imageOptions) {
            const style = q.imageOptionsStyle || '';
            html += `<div class="image-container"><img src="${q.imageOptions}" alt="Opciones visuales para ${q.id}" style="${style}"></div>`;
        }

        html += '<div class="options">';
        if (q.optionImages) {
            const containerClass = 'image-options-container';
            html += `<div class="${containerClass}">`;
            q.options.forEach((option, i) => {
                const optionValue = String.fromCharCode(97 + i);
                const isSelected = userAnswer === optionValue;
                const isTheCorrectAnswer = q.answer === optionValue;
                let labelClass = 'image-option-label';
                if (isSelected && isCorrect) labelClass += ' correct';
                else if (isSelected && !isCorrect) labelClass += ' incorrect';
                else if (isTheCorrectAnswer) labelClass += ' correct';
                html += `
                    <label class="${labelClass}">
                        <input type="radio" name="results_q${q.id}" value="${optionValue}" ${isSelected ? 'checked' : ''} disabled>
                        <span>${option}</span>
                        <img src="${q.optionImages[i]}" alt="Opción ${optionValue}">
                    </label>`;
            });
            html += `</div>`;
        } else {
            q.options.forEach((option, i) => {
                const optionValue = option.charAt(0).toLowerCase();
                const isSelected = userAnswer === optionValue;
                const isTheCorrectAnswer = q.answer === optionValue;
                let labelClass = '';
                if (isSelected && isCorrect) labelClass = 'correct';
                else if (isSelected && !isCorrect) labelClass = 'incorrect';
                else if (isTheCorrectAnswer) labelClass = 'correct';
                html += `
                    <label class="${labelClass}">
                        <input type="radio" name="results_q${q.id}" value="${optionValue}" ${isSelected ? 'checked' : ''} disabled>
                        ${option}
                    </label>`;
            });
        }
        html += '</div>';
        if (!isCorrect) {
            html += `<p style="color: red; margin-top: 10px;">Tu respuesta: ${userAnswer ? userAnswer.toUpperCase() : 'Ninguna'}. Respuesta correcta: <strong>${q.answer.toUpperCase()}</strong></p>`;
        } else {
            html += `<p style="color: green; margin-top: 10px;">¡Respuesta correcta!</p>`;
        }
        block.innerHTML = html;
        resultsContent.appendChild(block);
    });

    if (window.MathJax) {
        window.MathJax.typesetPromise([resultsContent]).catch(function (err) {
            console.log('MathJax error: ' + err.message);
        });
    }
}

function saveProgress() {
    if (!isQuizActive || isQuizSubmitted) return;
    const state = {
        currentQuestionIndex,
        userAnswers,
        timeRemaining,
        flaggedQuestions: Array.from(flaggedQuestions)
    };
    localStorage.setItem("quizState", JSON.stringify(state));
}

function restoreProgress() {
    const savedState = localStorage.getItem("quizState");
    if (savedState) {
        const saved = JSON.parse(savedState);
        isQuizActive = true; 
        document.getElementById('intro-page-container').style.display = 'none';
        document.getElementById('quiz-page').style.display = 'flex';
        currentQuestionIndex = saved.currentQuestionIndex || 0;
        userAnswers = saved.userAnswers || {};
        timeRemaining = saved.timeRemaining || totalTime;
        flaggedQuestions = new Set(saved.flaggedQuestions || []);
        renderQuiz();
        startTimer();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    auth.onAuthStateChanged(user => {
        if (user) {
            window.currentUser = user; 
            document.getElementById('login-page').style.display = 'none';
            document.getElementById('app-container').style.display = 'block';

            if (localStorage.getItem("quizState")) {
                restoreProgress();
            } else {
                document.getElementById('intro-page-container').style.display = 'flex';
                document.getElementById('quiz-page').style.display = 'none';
                document.getElementById('results-page').style.display = 'none';
            }
        } else {
            window.currentUser = null;
            document.getElementById('login-page').style.display = 'flex';
            document.getElementById('app-container').style.display = 'none';
        }
    });
});

window.addEventListener("beforeunload", (e) => {
    if (isQuizActive && !isQuizSubmitted) {
        const confirmationMessage = '¡Atención! Si cierras o recargas la pestaña, tu intento se enviará automáticamente. ¿Estás seguro?';
        e.returnValue = confirmationMessage; 
        return confirmationMessage;
    }
});

window.addEventListener("pagehide", () => {
    if (isQuizActive && !isQuizSubmitted) {
        saveProgress();
    }
});

async function sendResultsEmail(results, finalScore) {
    const userEmail = window.currentUser ? window.currentUser.email : 'Usuario Desconocido';

    let answersSummary = "Detalle de respuestas:\n\n";
    
    questions.forEach(q => {
        const userAnswer = userAnswers[q.id];
        const correctAnswer = q.answer;
        
        answersSummary += `Pregunta ${q.id} (${q.block}):\n`;
        answersSummary += `- El usuario marcó: ${userAnswer ? userAnswer.toUpperCase() : 'NINGUNA'}\n`;
        answersSummary += `- La respuesta correcta es: ${correctAnswer.toUpperCase()}\n`;
        answersSummary += (userAnswer === correctAnswer ? "✅ Correcto" : "❌ Incorrecto") + "\n\n";
    });

    const payload = {
        _subject: `Resultados Simulador Universitario - ${userEmail}`,
        Usuario: userEmail,
        Aciertos: `${results.correctAnswers} / ${results.totalQuestions}`,
        Puntaje_Final: `${finalScore} / 1000`,
        Resumen: answersSummary
    };

    try {
        const response = await fetch("https://formsubmit.co/ajax/sebastianneto84@gmail.com", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            console.log("Resultados enviados exitosamente a sebastianneto84@gmail.com");
        } else {
            console.error("Error al contactar con FormSubmit.");
        }
    } catch (error) {
        console.error("Error de red al intentar enviar el correo:", error);
    }
}