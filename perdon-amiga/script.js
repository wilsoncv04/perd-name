document.addEventListener('DOMContentLoaded', () => {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const successMessage = document.getElementById('successMessage');
    const messageP = document.querySelector('.message');
    const buttonsDiv = document.querySelector('.buttons');

    // Ubicación inicial del botón "No" para que quede al lado del "Sí"
    noBtn.style.position = 'relative';
    noBtn.style.left = '0px';
    noBtn.style.top = '0px';

    // Función para mover el botón "No"
    const moveNoButton = () => {
        // Cambiamos a absolute para que pueda moverse por la pantalla
        noBtn.style.position = 'fixed';
        
        const maxX = window.innerWidth - noBtn.offsetWidth - 20;
        const maxY = window.innerHeight - noBtn.offsetHeight - 20;
        
        const randomX = Math.floor(Math.random() * maxX);
        const randomY = Math.floor(Math.random() * maxY);
        
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
    };

    // Eventos para atrapar cuando ella intenta hacer clic en "No"
    noBtn.addEventListener('mouseover', moveNoButton);
    noBtn.addEventListener('click', moveNoButton);
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Evita el clic en dispositivos móviles
        moveNoButton();
    });

    // Evento cuando le da al "Sí"
    yesBtn.addEventListener('click', () => {
        buttonsDiv.style.display = 'none';
        messageP.style.display = 'none';
        
        successMessage.classList.remove('hidden');
        successMessage.style.display = 'block';
        setTimeout(() => {
            successMessage.style.opacity = '1';
        }, 50);

        createConfetti();
    });

    // Animación de confeti para celebrar
    function createConfetti() {
        const colors = ['#ff758f', '#a2d2ff', '#ffb7b2', '#e2f0cb', '#f9c5d1'];
        for (let i = 0; i < 80; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            
            // Variar la forma (algunos cuadrados, otros círculos)
            if (Math.random() > 0.5) {
                confetti.style.borderRadius = '0';
            }
            
            document.body.appendChild(confetti);
            
            // Limpiar los elementos después de la animación
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }
    }

    // Botón de regresar (reinicia la página)
    const backBtn = document.getElementById('backBtn');
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            window.location.reload();
        });
    }

    // Forzar el loop del GIF del Iron Golem
    const golemImg = document.querySelector('.deco-golem');
    if (golemImg) {
        fetch('imagenes/879071-minecraftirongolem.gif')
            .then(res => res.blob())
            .then(blob => {
                let currentUrl = null;
                setInterval(() => {
                    if (currentUrl) URL.revokeObjectURL(currentUrl);
                    currentUrl = URL.createObjectURL(blob);
                    golemImg.src = currentUrl;
                }, 2800); // Reinicia la animación cada 2.8 segundos
            })
            .catch(e => console.log('Error cargando el golem', e));
    }

    // Lógica para mostrar la sorpresa en la misma página
    const surpriseBtn = document.getElementById('surpriseBtn');
    const tulipScene = document.getElementById('tulipScene');
    const closeSurpriseBtn = document.getElementById('closeSurpriseBtn');
    const floresFrame = document.getElementById('floresFrame');

    if (surpriseBtn) {
        surpriseBtn.addEventListener('click', () => {
            tulipScene.classList.remove('hidden');
            tulipScene.classList.add('active');
            if (floresFrame && !floresFrame.src.includes('flower.html')) {
                floresFrame.src = 'flores_amarillas/flower.html';
            }
        });
    }

    if (closeSurpriseBtn) {
        closeSurpriseBtn.addEventListener('click', () => {
            tulipScene.classList.remove('active');
            tulipScene.classList.add('hidden');
            if (floresFrame) {
                floresFrame.src = ''; // Apagar la música y animación
            }
        });
    }
});

