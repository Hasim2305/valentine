const message = [
    "Are u sure ?",
    "Really ?",
    "Are u positive?",
    "Please say yes",
    "But why... ?",
    "If you say no, I will be really sad :(",
    "Really sad",
    "I will be very very sad",
    "Okay then, I will stop asking...",
    "Just kidding, say YES please 🥹",
    "Yes"
]

let messageIndex = 0;


/*function noClick() {
    const noButton = document.querySelector(".no_button");
    const yesButton = document.querySelector(".yes_button");
    if (!noButton || !yesButton) return;
    noButton.textContent = message[messageIndex];
    messageIndex = (messageIndex + 1) % message.length;
    const currentSize =  parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize =  `${currentSize * 1.5}px`;
    
}*/

function noClick() {
    const noButton = document.querySelector(".no_button");
    const yesButton = document.querySelector(".yes_button");
    if (!noButton || !yesButton) return;

    if (noButton.textContent === "Yes") {
        window.location.href = "yes_no_page.html";
        return;
    }

    noButton.textContent = message[messageIndex];
    messageIndex = (messageIndex + 1) % message.length;

    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}




function yesClick() {
    window.location.href = "yes_page.html";
}