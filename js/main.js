document.addEventListener('DOMContentLoaded', () => {
    // TIMER
    let seconds = 0;
    const headerTimer = document.getElementById('headerTimer');
    const footerTimer = document.getElementById('footerTimer');

    function updateTimer() {
        seconds++;
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        const timeString = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        headerTimer.textContent = timeString;
        footerTimer.textContent = timeString;
    }
    setInterval(updateTimer, 1000);

    const track = document.querySelector('.carousel__track');
    const prevButton = document.querySelector('.carousel__button--prev');
    const nextButton = document.querySelector('.carousel__button--next');
    const navContainer = document.querySelector('.carousel__nav');

    const slidesData = [
        { icon: 'fab fa-html5', title: 'HTML5', desc: 'Семантическая вёрстка, доступность, современные теги.' },
        { icon: 'fab fa-css3-alt', title: 'CSS3', desc: 'Flexbox, Grid, анимации, псевдоэлементы, переменные.' },
        { icon: 'fab fa-js', title: 'JavaScript', desc: 'ES6+, асинхронность, манипуляции с DOM, API.' },
        { icon: 'fab fa-bootstrap', title: 'Bootstrap', desc: 'Быстрая адаптивная вёрстка, кастомизация.' },
        { icon: 'fab fa-figma', title: 'Figma', desc: 'Дизайн-макеты, работа с компонентами, экспорт.' },
        { icon: 'fas fa-paint-brush', title: 'Photoshop', desc: 'Обработка графики, нарезка макетов.' },
    ];

    slidesData.forEach(slide => {
        const li = document.createElement('li');
        li.className = 'carousel__slide';
        li.innerHTML = `
            <i class="${slide.icon}"></i>
            <h3>${slide.title}</h3>
            <p>${slide.desc}</p>
        `;
        track.appendChild(li);
    });

    const slides = document.querySelectorAll('.carousel__slide');
    const slideWidth = 100;
    let currentIndex = 0;
    let dots = [];

    function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * slideWidth}%)`;
        dots.forEach((dot, i) => {
            dot.classList.toggle('carousel__nav-dot--active', i === currentIndex);
        });
    }

    slidesData.forEach((_, i) => {
        const dot = document.createElement('span');
        dot.className = 'carousel__nav-dot';
        dot.addEventListener('click', () => {
            currentIndex = i;
            updateCarousel();
        });
        navContainer.appendChild(dot);
        dots.push(dot);
    });
    if (dots.length) dots[0].classList.add('carousel__nav-dot--active');

    prevButton.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateCarousel();
    });

    nextButton.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateCarousel();
    });

    // TABS
    const tabs = document.querySelectorAll('.tabs__item');
    const panes = document.querySelectorAll('.tabs__pane');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabId = tab.dataset.tab;

            tabs.forEach(t => t.classList.remove('tabs__item--active'));
            tab.classList.add('tabs__item--active');

            panes.forEach(pane => {
                pane.classList.remove('tabs__pane--active');
                if (pane.dataset.tab === tabId) {
                    pane.classList.add('tabs__pane--active');
                }
            });
        });
    });

    // TEST
    const testForm = document.getElementById('testForm');
    const submitBtn = document.getElementById('submitTest');
    const testResult = document.getElementById('testResult');
    const pieChart = document.getElementById('pieChart');
    const resultPercent = document.getElementById('resultPercent');
    const resultText = document.getElementById('resultText');

    const questions = [
        {
            question: 'Что такое замыкание (closure) в JavaScript?',
            options: ['Функция, которая запоминает своё лексическое окружение', 'Встроенный метод объектов', 'Способ объявления переменных', 'Тип данных'],
            correct: 0
        },
        {
            question: 'Какой метод используется для добавления элемента в конец массива?',
            options: ['push()', 'pop()', 'shift()', 'unshift()'],
            correct: 0
        },
        {
            question: 'Что выведет console.log(typeof NaN)?',
            options: ['"number"', '"NaN"', '"undefined"', '"object"'],
            correct: 0
        },
        {
            question: 'Что такое "поднятие" (hoisting)?',
            options: ['Перемещение объявлений переменных и функций в начало области видимости', 'Ошибка выполнения', 'Способ вызова функции', 'Метод массива'],
            correct: 0
        },
        {
            question: 'Как проверить, является ли переменная массивом?',
            options: ['Array.isArray()', 'typeof', 'instanceof Array', 'Оба 1 и 3'],
            correct: 3
        },
        {
            question: 'Что делает метод map()?',
            options: ['Создаёт новый массив, преобразуя каждый элемент', 'Изменяет исходный массив', 'Фильтрует массив', 'Сортирует массив'],
            correct: 0
        },
        {
            question: 'Как объявить константу в ES6?',
            options: ['const', 'let', 'var', 'define'],
            correct: 0
        },
        {
            question: 'Что такое "строгий режим" (strict mode)?',
            options: ['Способ обработки ошибок', 'Более строгий синтаксис JavaScript', 'Режим компиляции', 'Библиотека'],
            correct: 1
        },
        {
            question: 'Какое значение имеет this в глобальной области видимости?',
            options: ['window (в браузере)', 'undefined', 'null', 'globalThis'],
            correct: 0
        },
        {
            question: 'Что выведет console.log(2 + "2")?',
            options: ['"22"', '4', 'NaN', 'Ошибка'],
            correct: 0
        }
    ];

    function renderTest() {
        let html = '';
        questions.forEach((q, index) => {
            html += `
                <div class="question">
                    <h3>${index + 1}. ${q.question}</h3>
                    <div class="question__options">
                        ${q.options.map((opt, optIndex) => `
                            <label>
                                <input type="radio" name="q${index}" value="${optIndex}">
                                ${opt}
                            </label>
                        `).join('')}
                    </div>
                </div>
            `;
        });
        testForm.innerHTML = html;
    }
    renderTest();

    submitBtn.addEventListener('click', () => {
        console.log('Button clicked');
        
        document.querySelectorAll('.question__correct').forEach(el => el.remove());

        let correctCount = 0;
        questions.forEach((q, index) => {
            const selected = document.querySelector(`input[name="q${index}"]:checked`);
            if (selected && parseInt(selected.value) === q.correct) {
                correctCount++;
            }

            const questionDiv = document.querySelectorAll('.question')[index];
            if (questionDiv) {
                const correctDiv = document.createElement('div');
                correctDiv.className = 'question__correct';
                correctDiv.textContent = `Правильный ответ: ${q.options[q.correct]}`;
                questionDiv.appendChild(correctDiv);
            }
        });

        const percent = Math.round((correctCount / questions.length) * 100);
        const angle = (percent / 100) * 360;

        pieChart.style.background = `conic-gradient(var(--neon-blue) ${angle}deg, #333 ${angle}deg)`;
        resultPercent.textContent = `${percent}%`;
        resultText.textContent = `Вы ответили правильно на ${correctCount} из ${questions.length}`;
        testResult.style.display = 'block';

        document.getElementById('test').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // SPIRIT
    const moodSlider = document.getElementById('moodSlider');
    const moodEmoji = document.getElementById('moodEmoji');

    const emojis = ['😢', '😟', '😐', '🙂', '😊', '😄', '😁', '😎', '🥳', '🤩'];

    function updateMood() {
        const value = parseInt(moodSlider.value);
        moodEmoji.textContent = emojis[value - 1];
    }
    moodSlider.addEventListener('input', updateMood);
    updateMood(); 

    // UP TO TEST
    document.querySelector('.hero__button').addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('test').scrollIntoView({ behavior: 'smooth' });
    });

    // UP LINK
    document.querySelector('.footer__up').addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});