document.addEventListener("DOMContentLoaded", () => {

    // Анимация появления элементов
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


    // Настройки фона
    const config = window.REDLIGHT_CONFIG;

    if (!config) {
        console.error("REDLIGHT_CONFIG не найден.");
        return;
    }

    const image = document.querySelector(".hero-image");
    const video = document.querySelector(".hero-video");

    if (!image || !video) return;

    // Прозрачность затемнения
    document.documentElement.style.setProperty(
        "--hero-overlay-opacity",
        config.overlayOpacity ?? 0.55
    );

    // Функция показа изображения
    function showImage() {
        video.classList.remove("active");
        image.style.backgroundImage = `url("${config.backgroundImage}")`;
        image.classList.add("active");
    }

    // Если выбран режим изображения
    if (config.backgroundMode === "image") {
        showImage();
        return;
    }

    // Если выбран режим видео
    if (config.backgroundMode === "video") {

        // Сначала показываем изображение
        showImage();

        video.muted = config.videoMuted ?? true;
        video.loop = config.videoLoop ?? true;
        video.autoplay = true;
        video.playsInline = true;

        video.src = config.backgroundVideo;

        video.addEventListener("canplay", () => {
            video.classList.add("active");
            image.classList.remove("active");

            video.play().catch(() => {
                showImage();
            });

        }, { once: true });

        video.addEventListener("error", () => {
            showImage();
        });

        video.load();
    }

});
