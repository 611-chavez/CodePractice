// script.js - Efectos bonitos para el Random Quote Generator

document.addEventListener('DOMContentLoaded', () => {
    const quoteBox = document.querySelector('.quote-box');
    const button = document.querySelector('button');

    // Animación suave al cargar nueva frase
    button.addEventListener('click', () => {
        quoteBox.style.opacity = '0';
        quoteBox.style.transform = 'scale(0.95)';

        setTimeout(() => {
            location.reload(); // Recarga para obtener nueva frase
        }, 300);
    });

    // Efecto hover en el botón
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-3px)';
    });

    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0)';
    });

    // Animación de entrada inicial
    setTimeout(() => {
        quoteBox.style.opacity = '1';
        quoteBox.style.transform = 'scale(1)';
    }, 200);

    // Copiar frase al hacer clic en ella (opcional y útil)
    quoteBox.addEventListener('click', () => {
        const text = document.querySelector('.quote').textContent;
        const author = document.querySelector('.author').textContent;
        const fullText = `${text}\n${author}`;

        navigator.clipboard.writeText(fullText).then(() => {
            // Feedback visual
            button.textContent = '¡Copiado al portapapeles!';
            button.style.background = '#4caf50';
            setTimeout(() => {
                button.textContent = 'Nueva Frase';
                button.style.background = '#ff6b6b';
            }, 2000);
        });
    });

    // Tooltip al pasar sobre la caja
    quoteBox.style.cursor = 'pointer';
    quoteBox.title = 'Haz clic para copiar la frase';
});