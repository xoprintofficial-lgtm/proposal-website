const yesBtn = document.getElementById('yesBtn');
const doubleYesBtn = document.getElementById('doubleYesBtn');
const heartsContainer = document.getElementById('hearts');

function celebrate() {
    alert("Yay! You said YES! ❤️ I love you, Bipina!");
    document.body.style.backgroundColor = "#ffccdd";

    // Create multiple flying hearts
    for (let i = 0; i < 30; i++) {
        createHeart();
    }
}

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.setProperty('--randX', Math.random());
    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 2000);
}

yesBtn.addEventListener('click', celebrate);
doubleYesBtn.addEventListener('click', celebrate);
const pokemon = document.querySelector('.pokemon');

pokemon.addEventListener('click', () => {
    alert("Pikachu says: ❤️ Love is in the air! ❤️");
    // Optionally, trigger more hearts when clicked
    for (let i = 0; i < 20; i++) {
        createHeart();
    }
});
