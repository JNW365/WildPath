const adventureButtons = document.querySelectorAll(".adventure-option");
const heroTitle = document.querySelector("#hero-title");
const heroDescription = document.querySelector(".hero-description");
const hero = document.querySelector(".hero");
const exploreButton = document.querySelector(".hero-button");
const heroBackground = document.querySelector(".hero-background");
const heroBackgroundNext = document.querySelector(".hero-background-next");
const selectedAdventure = document.querySelector("#selected-adventure");
const adventureForm = document.querySelector("#adventure-inquiry");
const formConfirmation = document.querySelector("#form-confirmation");
let currentBackground = heroBackground;

gsap.registerPlugin(ScrollTrigger);

gsap.set(".adventure-selector", {
  y: 30,
});

gsap.to(".hero-panel", {
  opacity: 1,
  duration: 1.2,
  delay: 0.8,
  ease: "power2.in",
});

exploreButton.addEventListener("click", (event) => {
  event.preventDefault();

  gsap.to(".adventure-selector", {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power2.out",
  });
});

adventureButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const adventure = button.dataset.adventure;
    selectedAdventure.value = adventure;

    gsap.to(".why-wildpath", {
      opacity: 0,
      duration: 0.5,
      ease: "power2.in",
      onComplete: () => {
        gsap.set(".adventure-form", {
          display: "block",
          opacity: 0,
        });

        gsap.to(".adventure-form", {
          opacity: 1,
          duration: 1.2,
          delay: 0.3,
          ease: "power2.in",
        });
      },
    });

    gsap.to([heroTitle, heroDescription], {
      opacity: 0,
      duration: 0.3,
      onComplete: () => {
        const nextBackground =
          currentBackground === heroBackground
            ? heroBackgroundNext
            : heroBackground;
        gsap.set(nextBackground, { opacity: 0 });
        nextBackground.style.zIndex = "1";
        currentBackground.style.zIndex = "0";
        if (adventure === "hiking") {
          heroTitle.textContent = "Find Your Trail.";
          heroDescription.textContent =
            "Explore scenic paths, discover hidden gems, and reconnect with nature.";
          nextBackground.style.backgroundImage = `
                linear-gradient(
                    to right,
                    rgba(17, 26, 23, 0.95),
                    rgba(17, 26, 23, 0.65) 25%,
                    rgba(17, 26, 23, 0.15)
                ),
                url("images/hiking1.jpg")
            `;
        } else if (adventure === "biking") {
          heroTitle.textContent = "Ride Beyond the Ordinary.";
          heroDescription.textContent =
            "Find thrilling trails and experience the outdoors on two wheels. Discover scenic routes, and enjoy the freedom of the ride.";
          nextBackground.style.backgroundImage = `
                linear-gradient(
                    to right,
                    rgba(17, 26, 23, 0.95),
                    rgba(17, 26, 23, 0.65) 25%,
                    rgba(17, 26, 23, 0.15)
                ),
                url("images/mtn-biking.jpg")
            `;
        } else if (adventure === "kayaking") {
          heroTitle.textContent = "Paddle Into Adventure";
          heroDescription.textContent =
            "Navigate peaceful waterways and discover the world from a new perspective.";
          nextBackground.style.backgroundImage = `
                linear-gradient(
                    to right,
                    rgba(17, 26, 23, 0.95),
                    rgba(17, 26, 23, 0.65) 25%,
                    rgba(17, 26, 23, 0.15)
                ),
                url("images/kayaking1.jpg")
            `;
        }
        gsap.to(nextBackground, {
          opacity: 1,
          duration: 1,
          ease: "power2.out",
          onComplete: () => {
            currentBackground = nextBackground;
          },
        });

        gsap.to([heroTitle, heroDescription], {
          opacity: 1,
          duration: 0.8,
        });
      },
    });

    adventureButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");
  });
});

adventureForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formHeading = document.querySelector(".adventure-form h2");
  const formDescription = document.querySelector(".adventure-form > p");

  // Hide the form contents
  gsap.set([formHeading, formDescription], {
    display: "none",
  });

  adventureForm.reset();

  gsap.set(adventureForm, {
    display: "none",
  });

  // Display confirmation
  formConfirmation.hidden = false;

  const resetTimeline = gsap.timeline({
    onComplete: () => {
      // Hide confirmation
      formConfirmation.hidden = true;

      // Restore form heading and description
      gsap.set([formHeading, formDescription, adventureForm], {
        display: "block",
        opacity: 0,
      });

      // Restore the form
      // Fade everything in simultaneously
      gsap.to([formHeading, formDescription, adventureForm], {
        opacity: 1,
        duration: 1,
        ease: "power2.out",
      });
    },
  });

  // Fade confirmation in
  resetTimeline.fromTo(
    formConfirmation,
    { autoAlpha: 0 },
    {
      autoAlpha: 1,
      duration: 1.2,
      ease: "power2.out",
    },
  );

  // Allow time to read the message
  resetTimeline.to(
    {},
    {
      duration: 0.5,
    },
  );

  // Fade confirmation out
  resetTimeline.to(formConfirmation, {
    autoAlpha: 0,
    duration: 1,
    ease: "power2.in",
  });
});

const customAdventureForm = document.querySelector("#custom-adventure-form");
const customFormConfirmation = document.querySelector(
  "#custom-form-confirmation",
);

customAdventureForm.addEventListener("submit", (event) => {
  event.preventDefault();

  // Elements that will fade out
  const elementsToHide = [
    ".section-heading",
    ".custom-adventure-form > h3",
    ".custom-adventure-form > p",
    "#custom-adventure-form",
  ];

  // Fade everything out together
  gsap.to(elementsToHide, {
    opacity: 0,
    duration: 0.8,
    ease: "power2.in",
    onComplete: () => {
      // Hide the original content
      gsap.set(elementsToHide, {
        display: "none",
      });

      customAdventureForm.reset();

      // Reveal the confirmation message
      customFormConfirmation.hidden = false;

      // Restore original background layer
      gsap.set(heroBackground, {
        opacity: 1,
      });

      gsap.set(heroBackgroundNext, {
        opacity: 0,
      });

      // Restore original stacking order
      heroBackground.style.zIndex = "1";
      heroBackgroundNext.style.zIndex = "0";

      // Reset background tracking
      currentBackground = heroBackground;

      gsap.fromTo(
        customFormConfirmation,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1.2,
          ease: "power2.out",
        },
      );
    },
  });
});

// timeline animations
gsap.fromTo(
  ".timeline",
  {
    "--line-progress": 0,
  },
  {
    "--line-progress": 1,
    duration: 3,
    ease: "none",
    scrollTrigger: {
      trigger: ".timeline",
      start: "top 75%",
      end: "bottom 90%",
      scrub: 1,
    },
  },
);

gsap.utils.toArray(".timeline-item").forEach((item) => {
  gsap.fromTo(
    item,
    {
      autoAlpha: 0,
      y: 50,
    },
    {
      autoAlpha: 1,
      y: 0,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: item,
        start: "top 75%",
        toggleActions: "play none none reverse",
      },
    },
  );
});
