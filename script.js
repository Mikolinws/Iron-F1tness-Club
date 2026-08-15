 /* =========================================================
   IRON FITNESS CLUB — JAVASCRIPT
========================================================= */


/* =========================================================
   MOBILE MENU
========================================================= */

const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");

if (burger && nav) {

    burger.addEventListener("click", () => {

        const isActive = nav.classList.toggle("nav--active");

        burger.setAttribute(
            "aria-expanded",
            isActive
        );

    });


    // Закрываем меню после клика по ссылке

    const navLinks = document.querySelectorAll(".nav a");

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            nav.classList.remove("nav--active");

            burger.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}


/* =========================================================
   HEADER ON SCROLL
========================================================= */

const header = document.querySelector(".header");

function updateHeader() {

    if (!header) return;

    if (window.scrollY > 50) {

        header.classList.add("header--scrolled");

    } else {

        header.classList.remove("header--scrolled");

    }

}

window.addEventListener(
    "scroll",
    updateHeader
);

updateHeader();


/* =========================================================
   FAQ
========================================================= */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {

    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    if (!question || !answer) return;


    question.addEventListener("click", () => {


        const isOpen = item.classList.contains(
            "faq-item--active"
        );


        // Закрываем все остальные вопросы

        faqItems.forEach((otherItem) => {

            if (otherItem !== item) {

                otherItem.classList.remove(
                    "faq-item--active"
                );

                const otherAnswer =
                    otherItem.querySelector(".faq-answer");

                if (otherAnswer) {

                    otherAnswer.style.maxHeight = null;

                }

            }

        });


        // Если текущий вопрос уже открыт — закрываем

        if (isOpen) {

            item.classList.remove(
                "faq-item--active"
            );

            answer.style.maxHeight = null;

        }

        // Иначе открываем

        else {

            item.classList.add(
                "faq-item--active"
            );

            answer.style.maxHeight =
                answer.scrollHeight + "px";

        }

    });

});


/* =========================================================
   SMOOTH SCROLL
========================================================= */

const internalLinks = document.querySelectorAll(
    'a[href^="#"]'
);

internalLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId =
            link.getAttribute("href");

        if (
            !targetId ||
            targetId === "#"
        ) {
            return;
        }


        const target =
            document.querySelector(targetId);

        if (!target) return;


        event.preventDefault();


        const headerHeight =
            header
                ? header.offsetHeight
                : 0;


        const targetPosition =
            target.getBoundingClientRect().top +
            window.scrollY -
            headerHeight;


        window.scrollTo({

            top: targetPosition,

            behavior: "smooth"

        });

    });

});


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements = document.querySelectorAll(
    ".section-heading, " +
    ".program-card, " +
    ".trainer-card, " +
    ".price-card, " +
    ".rule-card, " +
    ".review-card, " +
    ".gallery__item, " +
    ".faq-item, " +
    ".contact-item"
);


revealElements.forEach((element) => {

    element.classList.add("reveal");

});


const revealObserver =
    new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) {
                    return;
                }


                entry.target.classList.add(
                    "reveal--visible"
                );


                observer.unobserve(
                    entry.target
                );

            });

        },

        {
            threshold: 0.12
        }

    );


revealElements.forEach((element) => {

    revealObserver.observe(element);

});


/* =========================================================
   BUTTON FEEDBACK
========================================================= */

const actionButtons = document.querySelectorAll(
    ".price-card .button, " +
    ".promotion .button, " +
    ".cta .button"
);


actionButtons.forEach((button) => {

    button.addEventListener("click", () => {

        button.style.transform =
            "scale(0.97)";


        setTimeout(() => {

            button.style.transform =
                "";

        }, 120);

    });

});


/* =========================================================
   CURRENT YEAR
========================================================= */

const footerYear =
    document.querySelector(".footer p");

if (footerYear) {

    footerYear.innerHTML =
        footerYear.innerHTML.replace(
            "2026",
            new Date().getFullYear()
        );

}


/* =========================================================
   CONSOLE MESSAGE
========================================================= */

console.log(
    "IRON Fitness Club — сайт загружен 💪"
);