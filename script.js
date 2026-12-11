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

const lightbox = document.querySelector("#lightbox");

if (lightbox) {
    const triggers = [...document.querySelectorAll(".photo-viewer-trigger")];
    const viewerImage = lightbox.querySelector("[data-image-viewer-image]");
    const viewerLegend = lightbox.querySelector("[data-image-viewer-legend]");
    const viewerStatus = lightbox.querySelector("[data-image-viewer-status]");
    const previousButton = lightbox.querySelector("[data-image-viewer-previous]");
    const nextButton = lightbox.querySelector("[data-image-viewer-next]");
    const closeButton = lightbox.querySelector("[data-image-viewer-close]");
    let activeIndex = 0;
    let activeTrigger = null;

    const showImage = (index) => {
        activeIndex = index;
        const trigger = triggers[activeIndex];
        const thumbnail = trigger.querySelector("img[data-full-img]");
        const caption = trigger.closest("p")?.nextElementSibling?.querySelector("small");

        viewerImage.src = thumbnail.dataset.fullImg;
        viewerImage.alt = thumbnail.alt;
        lightbox.setAttribute(
            "aria-label",
            `Photo ${activeIndex + 1} sur ${triggers.length} : ${thumbnail.alt}`
        );
        viewerLegend.textContent = caption?.textContent.trim() || "";
        viewerLegend.hidden = !caption;
        viewerStatus.textContent = `${activeIndex + 1} / ${triggers.length}`;
        const focusedButton = document.activeElement;
        previousButton.disabled = activeIndex === 0;
        nextButton.disabled = activeIndex === triggers.length - 1;

        if (
            (focusedButton === previousButton && previousButton.disabled) ||
            (focusedButton === nextButton && nextButton.disabled)
        ) {
            closeButton.focus();
        }
    };

    document.body.addEventListener("click", (event) => {
        const clickedImage = event.target.closest("[data-full-img]");
        const trigger = clickedImage?.closest(".photo-viewer-trigger")
            || event.target.closest(".photo-viewer-trigger");

        if (!trigger) {
            return;
        }

        const index = triggers.indexOf(trigger);

        if (index !== -1) {
            activeTrigger = trigger;
            showImage(index);
            lightbox.showModal();
            closeButton.focus();
        }
    });

    previousButton.addEventListener("click", () => {
        if (activeIndex > 0) {
            showImage(activeIndex - 1);
        }
    });

    nextButton.addEventListener("click", () => {
        if (activeIndex < triggers.length - 1) {
            showImage(activeIndex + 1);
        }
    });

    closeButton.addEventListener("click", () => lightbox.close());

    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            lightbox.close();
        }
    });

    lightbox.addEventListener("close", () => {
        viewerImage.removeAttribute("src");
        activeTrigger?.focus({ preventScroll: true });
    });

    document.addEventListener("keydown", (event) => {
        if (!lightbox.open) {
            return;
        }

        if (event.key === "Escape") {
            event.preventDefault();
            lightbox.close();
        } else if (event.key === "ArrowLeft" && activeIndex > 0) {
            event.preventDefault();
            showImage(activeIndex - 1);
        } else if (event.key === "ArrowRight" && activeIndex < triggers.length - 1) {
            event.preventDefault();
            showImage(activeIndex + 1);
        }
    });
}