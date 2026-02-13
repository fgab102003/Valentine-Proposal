const msgs = [
    "Sure na?",
    "Totoo ba 'yan?",
    "Final na?",
    "Kawawa naman ako huhu ˙◠˙",
    "Pretty please my abunjing .·°՞(っ-ᯅ-ς)՞°·.",
    "Please say yes na po (っ˃̣̣̥ -˂̣̣̥ς)",
    "Hmp dun ka na nga!",
    "Di tayo bati! (¬`‸´¬)",
    "Joke lang, press yes na please! ( ˶˘ ³˘)♡"
]

let msgIndex = 0;

function handleYesClick() {
    window.location.href = "yes_page.html";
}

function handleNoClick() {
    const yesButton = document.querySelector(".yes");
    const noButton = document.querySelector(".no");
    noButton.textContent = msgs[msgIndex];
    msgIndex = (msgIndex + 1) % msgs.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}