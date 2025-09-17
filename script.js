// Variables globales
let currentScreen = 1;
let balloonsPopped = 0;
let totalBalloons = 6;

// Función para mostrar una pantalla específica
function goToScreen(screenId) {
    // Ocultar todas las pantallas
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Mostrar la pantalla solicitada
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
    }
}

// Función para avanzar a la siguiente pantalla
function nextScreen() {
    currentScreen++;
    goToScreen(`screen${currentScreen}`);
}

// Manejar respuesta del estado de ánimo
function handleMoodResponse(mood) {
    if (mood === 'bien') {
        goToScreen('screen2-bien');
    } else {
        goToScreen('screen2-mal');
    }
}

// Mostrar mensaje de reintentar
function showRetryMessage() {
    goToScreen('screen2-retry');
}

// Verificar la fecha ingresada
function checkDate() {
    const dateInput = document.getElementById('dateInput');
    const errorMessage = document.getElementById('dateError');
    const userInput = dateInput.value.toLowerCase().trim();
    
    // Respuestas correctas posibles
    const correctAnswers = [
        '1 de julio del 2021',
        '1 de julio de 2021',
        '1 julio 2021',
        'julio 1 2021',
        '01/07/2021',
        '1/7/2021',
        '01-07-2021',
        '1-7-2021'
    ];
    
    let isCorrect = false;
    for (let answer of correctAnswers) {
        if (userInput.includes(answer.toLowerCase()) || 
            userInput === answer.toLowerCase()) {
            isCorrect = true;
            break;
        }
    }
    
    if (isCorrect) {
        errorMessage.style.display = 'none';
        goToScreen('screen5');
    } else {
        errorMessage.style.display = 'block';
        dateInput.value = '';
        // Agregar efecto de shake al input
        dateInput.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            dateInput.style.animation = '';
        }, 500);
    }
}

// Permitir verificar fecha con Enter
document.addEventListener('DOMContentLoaded', function() {
    const dateInput = document.getElementById('dateInput');
    if (dateInput) {
        dateInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                checkDate();
            }
        });
    }
});

// Abrir caja de regalo
function openGiftBox() {
    const bow = document.getElementById('bow');
    const boxTop = document.getElementById('boxTop');
    
    bow.addEventListener('click', function() {
        boxTop.classList.add('opened');
        setTimeout(() => {
            goToScreen('screen6');
        }, 1000);
    });
}

// Inicializar eventos de la caja de regalo cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    const bow = document.getElementById('bow');
    if (bow) {
        bow.addEventListener('click', function() {
            const boxTop = document.getElementById('boxTop');
            boxTop.classList.add('opened');
            setTimeout(() => {
                goToScreen('screen6');
            }, 1000);
        });
    }
});

// Mostrar carta y luego globos
function showLetterAndBalloons() {
    const letterContainer = document.getElementById('letterContainer');
    const balloonsContainer = document.getElementById('balloonsContainer');
    
    // Mostrar carta primero
    setTimeout(() => {
        // Después de 3 segundos, mostrar globos
        balloonsContainer.style.display = 'flex';
        
        // Animar la aparición de cada globo
        const balloons = document.querySelectorAll('.balloon');
        balloons.forEach((balloon, index) => {
            setTimeout(() => {
                balloon.style.opacity = '0';
                balloon.style.transform = 'translateY(50px)';
                balloon.style.transition = 'all 0.5s ease';
                
                setTimeout(() => {
                    balloon.style.opacity = '1';
                    balloon.style.transform = 'translateY(0)';
                }, 100);
            }, index * 500);
        });
    }, 3000);
}

// Explotar globo
function popBalloon(balloon) {
    const message = balloon.getAttribute('data-message');
    const balloonMessage = document.getElementById('balloonMessage');
    const continueBtn = document.getElementById('continueAfterBalloons');
    
    // Efecto de explosión
    balloon.style.transform = 'scale(1.5)';
    balloon.style.opacity = '0';
    balloon.innerHTML = '💥';
    
    setTimeout(() => {
        balloon.style.display = 'none';
        balloonsPopped++;
        
        // Mostrar mensaje
        balloonMessage.innerHTML = message;
        balloonMessage.style.display = 'block';
        balloonMessage.style.animation = 'fadeIn 0.5s ease-in-out';
        
        // Si todos los globos han sido explotados, mostrar botón continuar
        if (balloonsPopped >= totalBalloons) {
            setTimeout(() => {
                continueBtn.style.display = 'inline-block';
                continueBtn.style.animation = 'fadeIn 0.5s ease-in-out';
            }, 2000);
        }
    }, 300);
}

// Abrir sobre
function openEnvelope() {
    const envelope = document.getElementById('envelope');
    const letterContent = document.getElementById('letterContent');
    const yellowSong = document.getElementById('yellowSong');
    
    envelope.classList.add('opened');
    
    setTimeout(() => {
        letterContent.style.display = 'block';
        

    }, 800);
}

// Inicializar eventos cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    // Mostrar globos automáticamente en la pantalla 6
    const screen6 = document.getElementById('screen6');
    if (screen6) {
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'attributes' && 
                    mutation.attributeName === 'class' && 
                    screen6.classList.contains('active')) {
                    showLetterAndBalloons();
                }
            });
        });
        
        observer.observe(screen6, {
            attributes: true,
            attributeFilter: ['class']
        });
    }
    
    // Agregar animación de shake para errores
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-10px); }
            75% { transform: translateX(10px); }
        }
    `;
    document.head.appendChild(style);
});

// Función para crear confeti
function createConfetti() {
    const colors = ['#ff6b9d', '#ffd700', '#ff9ff3', '#c44569', '#667eea'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        confetti.style.animation = `confettiFall ${Math.random() * 3 + 2}s linear forwards`;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

// Agregar animación de confeti
document.addEventListener('DOMContentLoaded', function() {
    const style = document.createElement('style');
    style.textContent += `
        @keyframes confettiFall {
            to {
                transform: translateY(100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});

// Crear confeti cuando se llega a la pantalla final
function goToFinalScreen() {
    goToScreen('screen12');
    createConfetti();
}

// Función mejorada para ir a la pantalla 12
function goToScreen12() {
    goToScreen('screen12');
    setTimeout(createConfetti, 500);
}

// Actualizar los botones de la pantalla 11 para usar la nueva función
document.addEventListener('DOMContentLoaded', function() {
    // Reemplazar los onclick de los botones de la pantalla 11
    setTimeout(() => {
        const finalButtons = document.querySelectorAll('#screen11 .option-btn');
        finalButtons.forEach(button => {
            button.setAttribute('onclick', 'goToScreen12()');
        });
    }, 1000);
});

