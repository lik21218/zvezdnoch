class Slider {
    constructor() {
        this.slides = document.querySelectorAll('.slide');
        this.prevBtn = document.querySelector('.prev-btn');
        this.nextBtn = document.querySelector('.next-btn');
        this.indicatorsContainer = document.getElementById('indicators');
        this.currentSlide = 0;
        this.autoSlideTimer = null;

        this.init();
    }

    init() {
        // Создание индикаторов
        this.slides.forEach((_, index) => {
            const indicator = document.createElement('div');

            indicator.className = 'indicator';

            if (index === 0) {
                indicator.classList.add('active');
            }

            indicator.addEventListener('click', () => {
                this.goToSlide(index);
            });

            this.indicatorsContainer.appendChild(indicator);
        });

        // Кнопка назад
        this.prevBtn.addEventListener('click', () => {
            this.prevSlide();
        });

        // Кнопка вперёд
        this.nextBtn.addEventListener('click', () => {
            this.nextSlide();
        });

        // Подготовка видео
        this.setupVideoHandling();

        // Запуск автоматического переключения
        this.startAutoSlide();
    }

    // Определяем продолжительность текущего слайда
    getSlideDuration() {
        const currentSlide = this.slides[this.currentSlide];

        // Если внутри слайда есть видео
        const video = currentSlide.querySelector('video');

        if (video) {
            return 10000; // видео показываем 10 секунд
        }

        return 3000; // картинку показываем 5 секунд
    }

    // Запуск автоматического переключения
    startAutoSlide() {
        // На всякий случай удаляем старый таймер
        clearTimeout(this.autoSlideTimer);

        // Ставим новый таймер
        this.autoSlideTimer = setTimeout(() => {
            this.nextSlide();
        }, this.getSlideDuration());
    }

    // Переход на конкретный слайд
    goToSlide(index) {
        // Убираем активность с текущего слайда
        this.slides[this.currentSlide].classList.remove('active');

        this.indicatorsContainer
            .children[this.currentSlide]
            .classList.remove('active');

        // Новый текущий слайд
        this.currentSlide = index;

        // Делаем его активным
        this.slides[this.currentSlide].classList.add('active');

        this.indicatorsContainer
            .children[this.currentSlide]
            .classList.add('active');

        // Управление видео
        this.handleVideoPlayback();

        // Перезапускаем таймер именно для нового слайда
        this.startAutoSlide();
    }

    // Следующий слайд
    nextSlide() {
        const next =
            (this.currentSlide + 1) % this.slides.length;

        this.goToSlide(next);
    }

    // Предыдущий слайд
    prevSlide() {
        const prev =
            (this.currentSlide - 1 + this.slides.length) %
            this.slides.length;

        this.goToSlide(prev);
    }

    // Подготовка всех видео
    setupVideoHandling() {
        this.slides.forEach((slide) => {
            const video = slide.querySelector('video');

            if (video) {
                video.pause();
                video.currentTime = 0;
            }
        });

        // Если первый слайд видео — запускаем его
        this.handleVideoPlayback();
    }

    // Управление воспроизведением видео
    handleVideoPlayback() {
        const currentSlide = this.slides[this.currentSlide];

        // Видео текущего слайда
        const video = currentSlide.querySelector('video');

        if (video) {
            video.currentTime = 0;

            video.play().catch(() => {
                console.log('Автовоспроизведение видео заблокировано');
            });
        }

        // Останавливаем остальные видео
        this.slides.forEach((slide, index) => {
            if (index !== this.currentSlide) {
                const otherVideo = slide.querySelector('video');

                if (otherVideo) {
                    otherVideo.pause();
                    otherVideo.currentTime = 0;
                }
            }
        });
    }
}


// Инициализация слайдера
document.addEventListener('DOMContentLoaded', () => {
    new Slider();
});







/* =====================================
   НЕЗАВИСИМЫЙ РАССКАЗ
   ===================================== */

const storyLines = [
    "Иногда тот, кто спасает нас, совсем рядом.",
    "Его хозяин тяжело заболел и почти не вставал с постели.",
    "Кот чувствовал то, чего не замечал человек.",
    "Он словно ощущал приближение чего-то тёмного.",
    "Днём кот не отходил от хозяина.",
    "А по ночам особенно внимательно смотрел в тёмные углы комнаты.",
    "Он знал: там кто-то есть.",
    "И однажды тьма действительно пришла.",
    "В дверях появилась женщина необыкновенной, почти пугающей красоты.",
    "Вокруг неё медленно клубилась чёрная дымка.",
    "Тьма приблизилась к больному и начала окутывать его душу.",
    "Но кот не отступил.",
    "Из его сердца засияли тонкие золотые нити.",
    "Они окружили хозяина и остановили тёмную силу.",
    "Золото становилось всё ярче.",
    "А тьма — всё слабее.",
    "Кот продолжал защищать человека до последнего мгновения.",
    "И когда тьма отступила, она забрала с собой золотой клубок.",
    "Кот спокойно последовал за ней.",
    "Он не боялся.",
    "Он сделал свой выбор.",
    "Потому что между котом и его хозяином иногда существует особая связь.",
    "Такая связь, которую невозможно объяснить словами.",
    "Обычно кошки — мягкие, ласковые и удивительно нежные создания.",
    "Но стоит появиться мышке или крысе...",
    "И в маленьком коте просыпается настоящий тигр.",
    "Он становится бесстрашным защитником своего дома.",
    "Так кошки охраняют наше жилище.",
    "А иногда, кажется, они охраняют даже нас самих.",
    "Возможно, именно поэтому говорят:",
    "Кошки приходят в нашу жизнь не случайно."
];

const storyBox = document.getElementById("story-text");

let storyIndex = 0;

function showStoryLine() {

    storyBox.innerHTML = "";

    const line = document.createElement("div");

    line.className = "story-line";

    line.textContent = storyLines[storyIndex];

    storyBox.appendChild(line);

    storyIndex++;

    if (storyIndex < storyLines.length) {

        setTimeout(showStoryLine, 4500);

    } else {

        // После окончания рассказа
        // начинаем сначала через 5 секунд

        setTimeout(() => {

            storyIndex = 0;

            showStoryLine();

        }, 5000);
    }
}

/* Запускаем рассказ после загрузки страницы */

document.addEventListener("DOMContentLoaded", () => {

    setTimeout(showStoryLine, 1000);

});