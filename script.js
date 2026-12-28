// AI PLAN:
// 1. Add falling snow animation.
// 2. Make the surprise button scroll to the message section.
// 3. Create an interactive gift opening effect.
// 4. Show a special New Year message for Afruz.

const snowContainer = document.getElementById("snow");

// Qor yog'ishi
function createSnow() {
    const snow = document.createElement("div");

    snow.classList.add("snowflake");
    snow.innerHTML = "❄";

    snow.style.left = Math.random() * 100 + "vw";
    snow.style.fontSize = Math.random() * 15 + 10 + "px";
    snow.style.opacity = Math.random();
    snow.style.animationDuration = Math.random() * 5 + 5 + "s";

    snowContainer.appendChild(snow);

    setTimeout(() => {
        snow.remove();
    }, 10000);
}

setInterval(createSnow, 180);

// Syurpriz tugmasi
document.getElementById("startBtn").addEventListener("click", function () {
    document.querySelector(".message-section").scrollIntoView({
        behavior: "smooth"
    });
});

// Sovg'ani ochish
let giftOpened = false;

document.getElementById("giftBtn").addEventListener("click", function () {

    if (giftOpened) return;

    giftOpened = true;

    document.getElementById("gift").innerHTML = "🎉";

    document.getElementById("giftMessage").innerHTML = `
        🎊 AFRUZ! 🎊 <br><br>

        Senga yangi yilda ulkan omad,
        cheksiz baxt va juda ko‘p quvonch tilaymiz! <br><br>

        Sinfimizdagi kulgu va pozitiv
        hech qachon kamaymasin! 😂 <br><br>

        2027 YILING AJOYIB O‘TSIN! ❤️
    `;

    this.innerHTML = "SOVG‘A OCHILDI! ❤️";
});