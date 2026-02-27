import './src/style.css';

let secretNumber;
let attempts = [];
let maxAttempts = 10;
let gameActive = true;

const generateSecretNumber = () => {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = [];
    gameActive = true;
    console.log('Загаданное число:', secretNumber);
};

const renderCounter = () => {
    const total = attempts.length;
    const remaining = maxAttempts - total;
    return `
        <div class="attempts-left">
            Осталось попыток: <strong>${remaining}</strong>
        </div>
    `;
};

const renderAttempt = (attempt) => `
    <li class="${attempt.correct ? 'win' : attempt.tooLow ? 'low' : 'high'}">
        ${attempt.number} → ${attempt.message}
    </li>
`;

const render = () => {
    const app = document.getElementById('app');
    const remaining = maxAttempts - attempts.length;
    
    let statusMessage = '';
    let inputDisabled = false;
    
    if (attempts.length === 0) {
        statusMessage = `Я загадал число от 1 до 100. У тебя ${maxAttempts} попыток!`;
    } else if (!gameActive) {
        statusMessage = attempts[attempts.length - 1].correct 
            ? `🎉 Поздравляю! Ты угадал за ${attempts.length} попыток!`
            : `💀 Проиграл! Было число ${secretNumber}.`;
        inputDisabled = true;
    } else if (remaining === 0) {
        statusMessage = `💀 Попытки закончились! Было число ${secretNumber}.`;
        inputDisabled = true;
        gameActive = false;
    } else {
        const lastAttempt = attempts[attempts.length - 1];
        statusMessage = lastAttempt.message;
    }
    
    app.innerHTML = `
        <div class="app">
            <div class="header">
                <h1>🎲 Угадай число</h1>
                <div class="status">${statusMessage}</div>
                ${renderCounter()}
            </div>
            
            <div class="input-section">
                <input type="number" id="guessInput" placeholder="Твой вариант (1-100)" 
                       ${inputDisabled ? 'disabled' : ''} min="1" max="100">
                <button id="submitBtn" ${inputDisabled ? 'disabled' : ''}>Проверить</button>
            </div>
            
            <div class="history-section">
                <h3>📝 История попыток (${attempts.length}/${maxAttempts})</h3>
                ${attempts.length === 0 
                    ? '<div class="empty">Попыток пока нет</div>'
                    : `<ul class="attempts-list">
                        ${attempts.slice().reverse().map(renderAttempt).join('')}
                       </ul>`
                }
            </div>
            
            <div class="actions">
                <button id="restartBtn" class="btn-restart">🔄 Начать заново</button>
            </div>
        </div>
    `;
    
    attachEventListeners();
};

const attachEventListeners = () => {
    const input = document.getElementById('guessInput');
    const submitBtn = document.getElementById('submitBtn');
    const restartBtn = document.getElementById('restartBtn');
    
    if (submitBtn) submitBtn.addEventListener('click', handleGuess);
    if (input) input.addEventListener('keypress', (e) => e.key === 'Enter' && handleGuess());
    if (restartBtn) restartBtn.addEventListener('click', restartGame);
};

const handleGuess = () => {
    const input = document.getElementById('guessInput');
    const guess = parseInt(input.value);
    
    if (isNaN(guess) || guess < 1 || guess > 100) {
        alert('Введите число от 1 до 100!');
        return;
    }
    
    if (!gameActive) return;
    
    const remaining = maxAttempts - attempts.length;
    if (remaining <= 0) return;
    
    const guessObj = { number: guess };
    if (guess === secretNumber) {
        guessObj.message = '🎉 Угадал!';
        guessObj.correct = true;
        gameActive = false;
    } else if (guess < secretNumber) {
        guessObj.message = '📈 Больше';
        guessObj.tooLow = true;
    } else {
        guessObj.message = '📉 Меньше';
    }
    
    attempts.push(guessObj);
    input.value = '';
    render();
};

const restartGame = () => {
    generateSecretNumber();
    render();
};

generateSecretNumber();
render();
