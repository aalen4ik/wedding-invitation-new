
const envelope = document.getElementById('envelope');
const openButton = document.getElementById('openEnvelope');
const openHint = document.getElementById('openHint');
const weddingSite = document.getElementById('weddingSite');
const petalsContainer = document.getElementById('petalsContainer');

let isOpened = false;

const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;


// ===== ОТКРЫТИЕ ПРИГЛАШЕНИЯ =====

openButton.addEventListener('click', () => {
    if (isOpened) return;

    isOpened = true;
    openButton.disabled = true;

    envelope.classList.add('open');
    createPetals();
    openHint.classList.add('hidden');

    const openingTime = reduceMotion ? 100 : 1500;

    setTimeout(() => {
        weddingSite.classList.add('is-visible');

        document.body.style.overflow = 'hidden';

        startRevealAnimation();

    }, openingTime);
});


// ===== АНИМАЦИЯ ПОЯВЛЕНИЯ БЛОКОВ =====

function startRevealAnimation() {

    const animatedElements = weddingSite.querySelectorAll(`
        .our-story,
        .details-heading,
        .details-photo,
        .detail-item,
        .program-heading,
        .timeline-item,
        .dresscode-heading,
        .dresscode-text,
        .color-item,
        .rsvp-heading,
        .rsvp-form
    `);

    animatedElements.forEach(element => {
        element.classList.add('reveal');
    });

    if (reduceMotion) {
        animatedElements.forEach(element => {
            element.classList.add('is-in-view');
        });

        return;
    }

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add('is-in-view');
                observer.unobserve(entry.target);
            }

        });

    }, {
        root: weddingSite,
        threshold: 0.12
    });

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}


// ===== RSVP: ОТПРАВКА ОТВЕТА В TELEGRAM =====

const rsvpForm = document.getElementById('rsvpForm');
const rsvpMessage = document.getElementById('rsvpMessage');

rsvpForm.addEventListener('submit', (event) => {

    event.preventDefault();

    const guestName = document
        .getElementById('guestName')
        .value
        .trim();

    const attendanceOption = document.querySelector(
        'input[name="attendance"]:checked'
    );

    if (!attendanceOption) {
        rsvpMessage.textContent =
            'Пожалуйста, выберите вариант ответа.';
        return;
    }

    const message =
        `Ответ на приглашение\n\n` +
        `Гость: ${guestName}\n` +
        `Ответ: ${attendanceOption.value}`;

    const telegramLink =
        `https://t.me/share/url?url=&text=${encodeURIComponent(message)}`;

    window.open(telegramLink, '_blank');

    rsvpMessage.textContent =
        'Открылся Telegram. Осталось отправить сообщение.';

});


// ===== ЛЕПЕСТКИ ПРИ ОТКРЫТИИ ПРИГЛАШЕНИЯ =====

function createPetals() {

    if (reduceMotion) return;

    const petals = ['🌸', '🌷', '✿', '❀'];

    for (let i = 0; i < 18; i++) {

        const petal = document.createElement('span');

        petal.className = 'petal';

        petal.textContent = petals[
            Math.floor(Math.random() * petals.length)
        ];

        petal.style.left = Math.random() * 100 + 'vw';
        petal.style.animationDuration =
            (5 + Math.random() * 5) + 's';
        petal.style.animationDelay =
            (Math.random() * 2) + 's';
        petal.style.fontSize =
            (12 + Math.random() * 13) + 'px';

        petalsContainer.appendChild(petal);

        setTimeout(() => {
            petal.remove();
        }, 12000);
    }
}
