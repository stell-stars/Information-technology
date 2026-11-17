const secretText = document.getElementById('secretText');
const btn = document.getElementById('btn');

btn.addEventListener('click', () => {
    secretText.classList.toggle('visible');

    if (secretText.classList.contains('visible')) {
    btn.textContent = 'Спрятать';
    } else {
    btn.textContent = 'Показать';
    }
});
