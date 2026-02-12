/*if (noButton.textContent === "Yes") {
        window.location.href = "yes_page.html";
    }*/
    noButton.addEventListener("click", () => {
    if (noButton.textContent === "Yes") {
        window.location.href = "yes_page.html";
    }
});


noButton.addEventListener("click", noClick);
yesButton.addEventListener("click", yesClick);