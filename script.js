alert("JavaScript подключился!");

// Кнопка «Нет»
const noBtn = document.getElementById("noBtn");
let noAttempts = 0;

function moveButton() {
    noAttempts++;

    if (noAttempts > 3) {
        window.location.href = "no.html";
        return;
    }
    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
}

// Компьютер
noBtn.addEventListener("mouseover", moveButton);

// Телефон
noBtn.addEventListener("touchstart", (event) => {
    event.preventDefault();
    moveButton();
}, { passive: false });


// Кнопка «Да»
const yesBtn = document.getElementById("yesBtn");

yesBtn.addEventListener("click", () => {
    alert("Для тебя приготовлен сюрприз, Зарюша! ❤️");

    document.querySelector(".container").style.display = "none";
    document.getElementById("envelope").style.display = "block";
});


// Открытие конверта
const seal = document.getElementById("seal");
const envelope = document.getElementById("envelope");

seal.addEventListener("click", () => {
    seal.style.display = "none";
    document.querySelector(".seal-hint").style.display = "none";
    envelope.classList.add("open");
});

// Кнопка «Прочесть»
const readBtn = document.getElementById("readBtn");

readBtn.addEventListener("click", () => {
    window.location.href = "letter.html";
});