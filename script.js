document.addEventListener('DOMContentLoaded', () => {

    // --- BANCO DE DADOS (CARTÕES E IMAGENS) ---

    // Os cartões binários. Cada um tem um "número mágico" (a potência de 2)
    // e os números que aparecem nele.
    const binaryCards = [
        { magicNumber: 1, numbers: [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31] },
        { magicNumber: 2, numbers: [2, 3, 6, 7, 10, 11, 14, 15, 18, 19, 22, 23, 26, 27, 30, 31] },
        { magicNumber: 4, numbers: [4, 5, 6, 7, 12, 13, 14, 15, 20, 21, 22, 23, 28, 29, 30, 31] },
        { magicNumber: 8, numbers: [8, 9, 10, 11, 12, 13, 14, 15, 24, 25, 26, 27, 28, 29, 30, 31] },
        { magicNumber: 16, numbers: [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31] },
    ];

    // Array de imagens/ícones correspondentes a cada número (usando emojis).
    // O índice 0 é nulo para que o número 1 corresponda ao índice 1.
    const secretImages = [
        null, '⭐', '🎈', '❤️', '🍀', '💎', '☀️', '🌙', '🔥', '🌊', '🌲',
        '🍎', '🍕', '🚀', '🎸', '⚽', '🔑', '🎁', '💡', '🏆', '⚓',
        '🗺️', '🏰', '🕰️', '🦉', '🦊', '🦄', '🤖', '👑', '🎩', '🔮', '🎉'
    ];


    // --- ELEMENTOS DO DOM ---
    const screens = {
        start: document.getElementById('start-screen'),
        game: document.getElementById('game-screen'),
        result: document.getElementById('result-screen'),
    };
    const startButton = document.getElementById('start-button');
    const cardDisplay = document.getElementById('card-display');
    const answerButtons = document.querySelectorAll('[data-answer]');
    const resultNumberDisplay = document.getElementById('result-number');
    const resultImageDisplay = document.getElementById('result-image');
    const explanationText = document.getElementById('explanation-text');
    const playAgainButton = document.getElementById('play-again-button');


    // --- ESTADO DO JOGO ---
    let currentCardIndex = 0;
    let guessedNumber = 0;
    let explanationCards = [];


    // --- FUNÇÕES ---
    function showScreen(screenName) {
        Object.values(screens).forEach(screen => screen.classList.remove('active'));
        screens[screenName].classList.add('active');
    }

    function startGame() {
        currentCardIndex = 0;
        guessedNumber = 0;
        explanationCards = [];
        showCard();
        showScreen('game');
    }

    function showCard() {
        cardDisplay.innerHTML = ''; // Limpa o cartão anterior
        const currentCard = binaryCards[currentCardIndex];
        currentCard.numbers.forEach(num => {
            const numberEl = document.createElement('div');
            numberEl.className = 'card-number';
            numberEl.textContent = num;
            cardDisplay.appendChild(numberEl);
        });
    }

    function handleAnswer(answer) {
        if (answer === 'yes') {
            const currentCard = binaryCards[currentCardIndex];
            guessedNumber += currentCard.magicNumber;
            explanationCards.push(currentCard.magicNumber);
        }

        currentCardIndex++;

        if (currentCardIndex < binaryCards.length) {
            showCard();
        } else {
            showResult();
        }
    }

    function showResult() {
        resultNumberDisplay.textContent = guessedNumber;
        resultImageDisplay.textContent = secretImages[guessedNumber] || '❔';
        
        // Monta a explicação
        if (explanationCards.length > 0) {
            const sumString = explanationCards.join(' + ');
            explanationText.textContent = `Seu número só apareceu nos cartões cujos "números mágicos" (o primeiro número de cada) eram ${sumString}. A soma deles revela o seu segredo: ${sumString} = ${guessedNumber}. É pura matemática!`;
        } else {
            explanationText.textContent = 'Você disse "Não" para todos os cartões, então seu número não estava na lista (ou você pensou em 0, seu espertinho!).';
        }

        showScreen('result');
    }

    // --- EVENT LISTENERS ---
    startButton.addEventListener('click', startGame);

    answerButtons.forEach(button => {
        button.addEventListener('click', () => handleAnswer(button.dataset.answer));
    });
    
    playAgainButton.addEventListener('click', () => showScreen('start'));

});