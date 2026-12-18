document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. АНИМАЦИЯ ПОЯВЛЕНИЯ ЭЛЕМЕНТОВ
    // =====================================

    const revealElements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach((element) => {
        observer.observe(element);
    });


    // =====================================
    // 2. НАСТРОЙКИ САЙТА
    // =====================================

    const config = typeof REDLIGHT_CONFIG !== "undefined"
        ? REDLIGHT_CONFIG
        : null;

    if (!config) {
        console.error("REDLIGHT_CONFIG не найден. Проверь js/config.js");
        return;
    }


    // =====================================
    // 3. ЭЛЕМЕНТЫ ФОНА
    // =====================================

    const image = document.querySelector(".hero-image");
    const video = document.querySelector(".hero-video");

    if (!image || !video) {
        console.error("Элементы фонового изображения или видео не найдены.");
        return;
    }


    // =====================================
    // 4. ЗАТЕМНЕНИЕ ФОНА
    // =====================================

    document.documentElement.style.setProperty(
        "--hero-overlay-opacity",
        config.overlayOpacity ?? 0.55
    );


    // =====================================
    // 5. ПОКАЗ ИЗОБРАЖЕНИЯ
    // =====================================

    function showImage() {

        video.pause();
        video.classList.remove("active");

        image.style.backgroundImage =
            `url("${config.backgroundImage}")`;

        image.classList.add("active");
    }


    // =====================================
    // 6. ВЫБОР РЕЖИМА ФОНА
    // =====================================

    if (config.backgroundMode === "image") {

        showImage();

    }


    // =====================================
    // 7. РЕЖИМ ВИДЕО
    // =====================================

    else if (config.backgroundMode === "video") {

        // Сначала показываем резервное изображение
        showImage();

        video.muted = config.videoMuted ?? true;
        video.loop = config.videoLoop ?? true;
        video.autoplay = true;
        video.playsInline = true;

        video.src = config.backgroundVideo;


        // Видео готово к воспроизведению
        video.addEventListener("canplay", () => {

            video.play()
                .then(() => {

                    video.classList.add("active");
                    image.classList.remove("active");

                })
                .catch((error) => {

                    console.warn(
                        "Не удалось запустить видео. Используется изображение.",
                        error
                    );

                    showImage();

                });

        }, { once: true });


        // Ошибка загрузки видео
        video.addEventListener("error", () => {

            console.warn(
                "Ошибка загрузки фонового видео. Используется изображение."
            );

            showImage();

        });


        video.load();

    }


    // =====================================
    // 8. НЕИЗВЕСТНЫЙ РЕЖИМ
    // =====================================

    else {

        console.warn(
            "Неизвестный backgroundMode. Используется изображение."
        );

        showImage();

    }

});
