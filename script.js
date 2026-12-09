const producerCarousel = document.querySelector("#producer-carousel");
const previousButton = document.querySelector('[data-carousel-direction="-1"]');
const nextButton = document.querySelector('[data-carousel-direction="1"]');

if (producerCarousel) {
    const firstCard = producerCarousel.querySelector("article");

    if (firstCard) {
        const gap = Number.parseFloat(getComputedStyle(producerCarousel).columnGap) || 0;
        const scrollDistance = firstCard.getBoundingClientRect().width + gap;
        const cards = [...producerCarousel.querySelectorAll("article")];
        const status = document.querySelector("#producer-carousel-status");

        const updateStatus = () => {
            if (status) {
                const currentIndex = Math.min(
                    cards.length - 1,
                    Math.round(producerCarousel.scrollLeft / scrollDistance)
                );
                status.textContent = `${currentIndex + 1} / ${cards.length}`;
            }
        };

        if (previousButton) {
            previousButton.addEventListener("click", () => {
                producerCarousel.scrollBy({ left: -scrollDistance, behavior: "smooth" });
            });
        }

        if (nextButton) {
            nextButton.addEventListener("click", () => {
                producerCarousel.scrollBy({ left: scrollDistance, behavior: "smooth" });
            });
        }

        producerCarousel.addEventListener("scroll", updateStatus, { passive: true });
        updateStatus();
    }
}