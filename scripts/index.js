const faqCards = document.querySelectorAll(".questions__card");

function toggleVisibility() {
    const cardContent = this.querySelector(".card__content");
    const arrowIcon = this.querySelector(".card__title > svg");
    cardContent.classList.toggle("hidden");
    arrowIcon.classList.toggle("rotated");
};

faqCards.forEach(card => {
    card.addEventListener("click", toggleVisibility);
});