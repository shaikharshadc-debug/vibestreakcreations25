function loadSlideImages(galleryWrapper) {
    if(!galleryWrapper) return;
    const imgs = galleryWrapper.querySelectorAll('img[data-src]');
    imgs.forEach(img=>{ if(!img.src && img.dataset.src) img.src = img.dataset.src; });
}

// ==========================
// Clean and Fixed JavaScript
// ==========================

document.addEventListener("DOMContentLoaded", function () {
    // ================================
    // Floating Background Icons
    // ================================
    
    const floatingIconsContainer = document.getElementById("floatingIcons");
    const icons = [
        { class: 'hashtag', icon: 'fas fa-hashtag' },
        { class: 'heart', icon: 'fas fa-heart' },
        { class: 'share', icon: 'fas fa-share-alt' },
        { class: 'comment', icon: 'fas fa-comment' },
        { class: 'like', icon: 'fas fa-thumbs-up' },
        { class: 'retweet', icon: 'fas fa-retweet' },
        { class: 'eye', icon: 'fas fa-eye' },
        { class: 'chart', icon: 'fas fa-chart-line' },
        { class: 'trending', icon: 'fas fa-chart-bar' },
        { class: 'video', icon: 'fas fa-video' },
        { class: 'image', icon: 'fas fa-image' },
        { class: 'link', icon: 'fas fa-link' },
        { class: 'users', icon: 'fas fa-users' },
        { class: 'analytics', icon: 'fas fa-chart-pie' },
        { class: 'engagement', icon: 'fas fa-bullseye' },
        { class: 'brand', icon: 'fas fa-certificate' },
        { class: 'camera', icon: 'fas fa-camera' },
        { class: 'edit', icon: 'fas fa-edit' },
        { class: 'filter', icon: 'fas fa-filter' },
        { class: 'search', icon: 'fas fa-search' },
        { class: 'mobile', icon: 'fas fa-mobile-alt' },
        { class: 'laptop', icon: 'fas fa-laptop' },
        { class: 'cloud', icon: 'fas fa-cloud' },
        { class: 'globe', icon: 'fas fa-globe' },
        { class: 'rocket', icon: 'fas fa-rocket' },
        { class: 'lightbulb', icon: 'fas fa-lightbulb' },
        { class: 'paint-brush', icon: 'fas fa-paint-brush' },
        { class: 'palette', icon: 'fas fa-palette' },
        { class: 'bullhorn', icon: 'fas fa-bullhorn' },
        { class: 'megaphone', icon: 'fas fa-bullhorn' }
    ];

    // Create 50 floating icons
    for (let i = 0; i < 50; i++) {
        const iconData = icons[Math.floor(Math.random() * icons.length)];
        const iconElement = document.createElement("div");
        iconElement.className = `floating-icon ${iconData.class}`;
        iconElement.innerHTML = `<i class="${iconData.icon}"></i>`;
        
        // Random position and animation properties
        const left = Math.random() * 100;
        const delay = Math.random() * 5;
        const duration = 20 + Math.random() * 20;
        const size = 16 + Math.random() * 16;
        
        iconElement.style.left = `${left}%`;
        iconElement.style.animationDelay = `${delay}s`;
        iconElement.style.animationDuration = `${duration}s`;
        iconElement.style.fontSize = `${size}px`;
        
        floatingIconsContainer.appendChild(iconElement);
    }

    // ================================
    // Smooth Scrolling for Navigation
    // ================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();

            const targetId = this.getAttribute("href");
            if (targetId === "#") return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: "smooth"
                });
            }
        });
    });

    // ================================
    // "Our Work" Image Gallery Section
    // ================================

    const cardsContainer = document.querySelector(".cards");

    // Add your project list here
    const projects = [
    {
        "title": "Festival1",
        "subtitle": "Festival Design",
        "image": "images/festival1.webp"
    },
    {
        "title": "Festival10",
        "subtitle": "Festival Design",
        "image": "images/festival10.webp"
    },
    {
        "title": "Festival11",
        "subtitle": "Festival Design",
        "image": "images/festival11.webp"
    },
    {
        "title": "Festival12",
        "subtitle": "Festival Design",
        "image": "images/festival12.webp"
    },
    {
        "title": "Festival13",
        "subtitle": "Festival Design",
        "image": "images/festival13.webp"
    },
    {
        "title": "Festival2",
        "subtitle": "Festival Design",
        "image": "images/festival2.webp"
    },
    {
        "title": "Festival3",
        "subtitle": "Festival Design",
        "image": "images/festival3.webp"
    },
    {
        "title": "Festival4",
        "subtitle": "Festival Design",
        "image": "images/festival4.webp"
    },
    {
        "title": "Festival5",
        "subtitle": "Festival Design",
        "image": "images/festival5.webp"
    },
    {
        "title": "Festival6",
        "subtitle": "Festival Design",
        "image": "images/festival6.webp"
    },
    {
        "title": "Festival7",
        "subtitle": "Festival Design",
        "image": "images/festival7.webp"
    },
    {
        "title": "Festival8",
        "subtitle": "Festival Design",
        "image": "images/festival8.webp"
    },
    {
        "title": "Festival9",
        "subtitle": "Festival Design",
        "image": "images/festival9.webp"
    }
];

    // Create gallery cards
    projects.forEach(project => {
        const card = document.createElement("li");
        card.className = "card";
        card.style.backgroundImage = `url(${project.image})`;
        card.innerHTML = `
            <span>${project.title}<br><small>${project.subtitle}</small></span>
        `;
        cardsContainer.appendChild(card);
    });

    const cards = document.querySelectorAll(".card");
    const totalCards = cards.length;
    let currentIndex = 0;

    // Position update
    function updateCards() {
        cards.forEach((card, index) => {
            let position = (index - currentIndex + totalCards) % totalCards;

            if (position === 0) {
                card.style.transform = "translateX(0) scale(1)";
                card.style.opacity = "1";
                card.style.zIndex = "10";
            } else if (position === 1 || position === totalCards - 1) {
                const direction = position === 1 ? 1 : -1;
                card.style.transform = `translateX(${direction * 220}px) scale(0.9)`;
                card.style.opacity = "0.8";
                card.style.zIndex = "5";
            } else if (position === 2 || position === totalCards - 2) {
                const direction = position === 2 ? 1 : -1;
                card.style.transform = `translateX(${direction * 380}px) scale(0.8)`;
                card.style.opacity = "0.6";
                card.style.zIndex = "1";
            } else {
                card.style.transform = "translateX(0) scale(0)";
                card.style.opacity = "0";
                card.style.zIndex = "0";
            }
        });
    }

    // Looping logic (infinite scroll)
    function nextCard() {
        currentIndex = (currentIndex + 1) % totalCards;
        updateCards();
    }

    updateCards();
    setInterval(nextCard, 3000);

    // ==========================================
    // Client Success Stories (Infinite Carousel)
    // ==========================================

    function initializeGallery(galleryId, prevBtnId, nextBtnId) {
        const galleryWrapper = document.getElementById(galleryId);
        const prevBtn = document.getElementById(prevBtnId);
        const nextBtn = document.getElementById(nextBtnId);
        const slides = galleryWrapper.querySelectorAll(".gallery-slide");

        if (!galleryWrapper || slides.length === 0) return;

        let currentSlide = 0;
        const totalSlides = slides.length;

        function getSlideWidth() {
            return slides[0].offsetWidth || galleryWrapper.clientWidth;
        }

        function showSlide(index, smooth = true) {
            // Infinite looping behavior
            if (index < 0) index = totalSlides - 1;
            if (index >= totalSlides) index = 0;

            currentSlide = index;
            const slideWidth = getSlideWidth();
            const scrollPosition = currentSlide * slideWidth;

            galleryWrapper.style.transition = smooth ? "transform 0.6s ease" : "none";
            galleryWrapper.style.transform = `translateX(-${scrollPosition}px)`;
            try{ loadSlideImages(galleryWrapper); }catch(e){}

        }

        prevBtn.addEventListener("click", () => showSlide(currentSlide - 1));
        nextBtn.addEventListener("click", () => showSlide(currentSlide + 1));

        window.addEventListener("resize", () => showSlide(currentSlide, false));

        // Auto scroll every 4 seconds
        setInterval(() => showSlide(currentSlide + 1), 4000);

        showSlide(0);
    }

    // Initialize all client galleries (looped)
    initializeGallery("galleryContainer1", "prevBtn1", "nextBtn1");
    initializeGallery("galleryContainer2", "prevBtn2", "nextBtn2");
    initializeGallery("galleryContainer3", "prevBtn3", "nextBtn3");
    initializeGallery("galleryContainer4", "prevBtn4", "nextBtn4");
});
// Universal Lazy Loader (production)
document.addEventListener("DOMContentLoaded", () => {
    const lazyImages = document.querySelectorAll("img[data-src]");
    const loadImage = (img) => {
        if (!img.dataset.src) return;
        img.src = img.dataset.src;
        if(img.dataset.srcset) img.srcset = img.dataset.srcset;
        img.removeAttribute("data-src");
    };
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    loadImage(entry.target);
                    obs.unobserve(entry.target);
                }
            });
        }, { rootMargin: "200px" });
        lazyImages.forEach(img => observer.observe(img));
    } else {
        lazyImages.forEach(img => loadImage(img));
    }
});

// Mobile: reduce icons via CSS
