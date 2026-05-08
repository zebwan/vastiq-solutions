/**
 * VASTIQ SOLUTIONS - Modern Corporate Website
 * Vanilla JS - Clean Rebuild
 */

(() => {
    'use strict';

    const CONFIG = {
        heroAutoplayDelay: 5500,
        reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
    };

    document.addEventListener('DOMContentLoaded', () => {
        initHeader();
        initMobileNav();
        initHeroSlider();
        initRevealAnimations();
        initSolutionsStacking();
        initVastAiSlider();
        initIndustriesAccordion();
        initEventsSection();
        initEventStack();
        initContactForm();
        initSmoothScroll();
        initNavActiveState();

        console.log(
            '%c VASTIQ SOLUTIONS ',
            'background: #10b981; color: #0a0f1a; font-size: 16px; font-weight: 800; padding: 8px 16px; border-radius: 4px;'
        );
        console.log(
            '%c Modern Digital Integration ',
            'color: #10b981; font-size: 12px; font-weight: 500;'
        );
    });

    // ==================== HEADER ====================
    function initHeader() {
        const header = document.getElementById('header');
        if (!header) return;

        let ticking = false;

        function updateHeader() {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            ticking = false;
        }

        window.addEventListener(
            'scroll',
            () => {
                if (!ticking) {
                    requestAnimationFrame(updateHeader);
                    ticking = true;
                }
            },
            { passive: true }
        );

        updateHeader();
    }

    // ==================== MOBILE NAV ====================
  function initMobileNav() {
    const menuToggle = document.getElementById("menuToggle");
    const navMobile = document.getElementById("navMobile");
    const navMobileClose = document.getElementById("navMobileClose");

    if (!menuToggle || !navMobile) return;

    const toggles = navMobile.querySelectorAll(
        ".nav-mobile-dropdown-toggle, .nav-mobile-nested-toggle"
    );

    function openMenu() {
        menuToggle.classList.add("active");
        navMobile.classList.add("active");
        menuToggle.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";
    }

    function closeMenu() {
        menuToggle.classList.remove("active");
        navMobile.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
    }

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-controls", "navMobile");

    menuToggle.addEventListener("click", function () {
        if (navMobile.classList.contains("active")) closeMenu();
        else openMenu();
    });

    if (navMobileClose) {
        navMobileClose.addEventListener("click", closeMenu);
    }

    toggles.forEach((toggle) => {
        toggle.addEventListener("click", function () {
            const target = document.getElementById(this.dataset.target);
            if (!target) return;

            this.classList.toggle("active");
            target.classList.toggle("active");
        });
    });

    navMobile.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navMobile.classList.contains("active")) {
            closeMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth >= 1280) {
            closeMenu();
        }
    });
}

    // ==================== HERO SLIDER ====================
    function initHeroSlider() {
        const slider = document.getElementById('heroSlider');
        if (!slider) return;

        const slides = slider.querySelectorAll('.hero-slide');
        const dots = document.querySelectorAll('.slider-dot');
        const prevBtn = document.getElementById('sliderPrev');
        const nextBtn = document.getElementById('sliderNext');

        if (!slides.length) return;

        let currentSlide = 0;
        let autoplayInterval = null;
        let isPaused = false;

        function goToSlide(index) {
            if (index < 0) index = slides.length - 1;
            if (index >= slides.length) index = 0;

            slides[currentSlide].classList.remove('active');
            if (dots[currentSlide]) dots[currentSlide].classList.remove('active');

            currentSlide = index;

            slides[currentSlide].classList.add('active');
            if (dots[currentSlide]) dots[currentSlide].classList.add('active');
        }

        function nextSlide() {
            goToSlide(currentSlide + 1);
        }

        function prevSlide() {
            goToSlide(currentSlide - 1);
        }

        function startAutoplay() {
            if (CONFIG.reducedMotion) return;
            stopAutoplay();
            autoplayInterval = setInterval(nextSlide, CONFIG.heroAutoplayDelay);
        }

        function stopAutoplay() {
            if (autoplayInterval) {
                clearInterval(autoplayInterval);
                autoplayInterval = null;
            }
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                if (!isPaused) startAutoplay();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                if (!isPaused) startAutoplay();
            });
        }

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                goToSlide(index);
                if (!isPaused) startAutoplay();
            });
        });

        slider.addEventListener('mouseenter', () => {
            isPaused = true;
            stopAutoplay();
        });

        slider.addEventListener('mouseleave', () => {
            isPaused = false;
            startAutoplay();
        });

        let touchStartX = 0;
        let touchEndX = 0;

        slider.addEventListener(
            'touchstart',
            (e) => {
                touchStartX = e.changedTouches[0].screenX;
                isPaused = true;
                stopAutoplay();
            },
            { passive: true }
        );

        slider.addEventListener(
            'touchend',
            (e) => {
                touchEndX = e.changedTouches[0].screenX;
                const diff = touchStartX - touchEndX;

                if (Math.abs(diff) > 50) {
                    if (diff > 0) nextSlide();
                    else prevSlide();
                }

                isPaused = false;
                startAutoplay();
            },
            { passive: true }
        );

        startAutoplay();
    }

    // ==================== REVEAL ANIMATIONS ====================
    function initRevealAnimations() {
        if (CONFIG.reducedMotion) return;

        const reveals = document.querySelectorAll('.reveal');
        if (!reveals.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                root: null,
                rootMargin: '0px 0px -100px 0px',
                threshold: 0.1
            }
        );

        reveals.forEach((el) => observer.observe(el));
    }

   function initSolutionsStacking() {
    if (CONFIG.reducedMotion) return;

    const stack = document.getElementById('solutionsStack');
    if (!stack) return;

    const cards = Array.from(stack.querySelectorAll('.solution-card'));
    if (!cards.length) return;

    let ticking = false;

    function clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    function getStickyTop() {
        const firstCard = cards[0];
        if (!firstCard) return 110;
        const top = parseFloat(getComputedStyle(firstCard).top);
        return Number.isFinite(top) ? top : 110;
    }

    function getCardHeight() {
        const inner = cards[0]?.querySelector('.solution-card-inner');
        if (!inner) return 620;
        return inner.getBoundingClientRect().height || 620;
    }

    function setDesktopHeight() {
        if (window.innerWidth < 1024) {
            stack.style.height = '';
            return;
        }

        const cardHeight = getCardHeight();
        const stickyTop = getStickyTop();
        const visiblePeek = Math.min(64, window.innerHeight * 0.08);
        const advance = Math.max(260, cardHeight - visiblePeek);
        const totalHeight = stickyTop + cardHeight + (advance * (cards.length - 1)) + 180;

        stack.style.height = `${Math.ceil(totalHeight)}px`;
    }

    function resetMobileState() {
        cards.forEach((card, i) => {
            card.style.transform = 'none';
            card.style.opacity = '1';
            card.style.zIndex = String(i + 1);
            card.classList.remove('active');
        });
    }

    function updateCards() {
        ticking = false;

        if (window.innerWidth < 1024) {
            resetMobileState();
            return;
        }

        setDesktopHeight();

        const rect = stack.getBoundingClientRect();
        const totalScrollable = Math.max(1, stack.offsetHeight - window.innerHeight);
        const progress = clamp((-rect.top) / totalScrollable, 0, 1);
        const activeIndex = Math.min(cards.length - 1, Math.floor(progress * cards.length));

        cards.forEach((card, i) => {
            let translateY = 0;
            let scale = 1;
            let opacity = 1;
            let zIndex = 1;

            if (i < activeIndex) {
                const passed = activeIndex - i;
                translateY = -8 * passed;
                scale = 1 - (0.015 * passed);
                opacity = Math.max(0.56, 1 - (0.13 * passed));
                zIndex = 20 + i;
                card.classList.remove('active');
     } else if (i === activeIndex) {
    translateY = 0;
    scale = 1;
    opacity = 1;
    zIndex = 60;
    card.classList.add('active');
} else {
    const upcoming = i - activeIndex;
    translateY = 18 * upcoming;
    scale = 1;
    opacity = 1;
    zIndex = 80 - upcoming;
    card.classList.remove('active');
}

            card.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`;
            card.style.opacity = String(opacity);
            card.style.zIndex = String(zIndex);
        });
    }

    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateCards);
            ticking = true;
        }
    }

    setDesktopHeight();
    updateCards();

    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', () => {
        setDesktopHeight();
        requestTick();
    });
    window.addEventListener('load', () => {
        setDesktopHeight();
        requestTick();
    });
}

    // ==================== VAST AI SLIDER ====================
const GAP = 210;

const positions = [
  { height: 500, z: -120, rotateY: 55,  x: -GAP * 3, y: 0, opacity: 0.08, clip: "polygon(0px 0px, 100% 10%, 100% 90%, 0px 100%)", clickable: false },
  { height: 480, z: -60,  rotateY: 38,  x: -GAP * 2, y: 0, opacity: 0.2,  clip: "polygon(0px 0px, 100% 8%, 100% 92%, 0px 100%)", clickable: false },
  { height: 450, z: 20,   rotateY: 18,  x: -GAP,     y: 0, opacity: 0.68, clip: "polygon(0px 0px, 100% 6%, 100% 94%, 0px 100%)", clickable: true },
  { height: 430, z: 140,  rotateY: 0,   x: 0,        y: 0, opacity: 1,    clip: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", clickable: true },
  { height: 450, z: 20,   rotateY: -18, x: GAP,      y: 0, opacity: 0.68, clip: "polygon(0px 6%, 100% 0px, 100% 100%, 0px 94%)", clickable: true },
  { height: 480, z: -60,  rotateY: -38, x: GAP * 2,  y: 0, opacity: 0.2,  clip: "polygon(0px 8%, 100% 0px, 100% 100%, 0px 92%)", clickable: false },
  { height: 500, z: -120, rotateY: -55, x: GAP * 3,  y: 0, opacity: 0.08, clip: "polygon(0px 10%, 100% 0px, 100% 100%, 0px 90%)", clickable: false }
];

class CircularSlider {
  constructor() {
    this.container = document.getElementById("sliderContainer");
    this.track = document.getElementById("sliderTrack");
    this.cards = Array.from(document.querySelectorAll(".card"));

    this.backdrop = document.getElementById("cardPopoutBackdrop");
    this.popout = document.getElementById("cardPopout");
    this.popoutImg = document.getElementById("cardPopoutImg");
    this.popoutTitle = document.getElementById("cardPopoutTitle");
    this.popoutIndex = document.getElementById("cardPopoutIndex");
    this.popoutDesc = document.getElementById("cardPopoutDesc");
    this.popoutClose = document.getElementById("cardPopoutClose");

    this.dotsWrap = document.getElementById("sliderDots");

    this.isDragging = false;
    this.startX = 0;
    this.dragDistance = 0;
    this.threshold = 70;
    this.processedSteps = 0;
    this.popoutOpen = false;
    this.autoSlide = null;
    this.autoDelay = 3000;

    this.init();
  }

  init() {
    this.limitCards();
    this.createDots();
    this.applyPositions();
    this.updateDots();
    this.attachEvents();
    this.startAutoSlide();
  }

  limitCards() {
    if (this.cards.length > positions.length) {
      this.cards.slice(positions.length).forEach((card) => card.remove());
      this.cards = this.cards.slice(0, positions.length);
    }
  }

  createDots() {
    if (!this.dotsWrap) return;
    this.dotsWrap.innerHTML = "";

    this.cards.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.className = "slider-dot";
      dot.type = "button";
      dot.setAttribute("aria-label", `Go to slide ${index + 1}`);

      dot.addEventListener("click", () => {
        this.goToIndex(index);
        this.restartAutoSlide();
      });

      this.dotsWrap.appendChild(dot);
    });
  }

  updateDots() {
    if (!this.dotsWrap) return;
    const dots = [...this.dotsWrap.querySelectorAll(".slider-dot")];
    const activeIndex = 3; // center slot
    const activeCard = this.cards[activeIndex];
    const title = activeCard?.dataset.title;

    const originalIndex = this.getOriginalIndexByTitle(title);

    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === originalIndex);
    });
  }

  getOriginalIndexByTitle(title) {
    const originals = [
      "Threat Detection",
      "Incident Management",
      "Customized & Unified Dashboards",
      "Vendor-Agnostic Platform",
      "AI & Automation",
      "Command Centre Ecosystem",
      "AI & Automation"
    ];
    return Math.max(0, originals.indexOf(title));
  }

  applyPositions() {
    this.cards.forEach((card, index) => {
      const pos = positions[index];
      gsap.set(card, {
        height: pos.height,
        opacity: pos.opacity,
        clipPath: pos.clip,
        zIndex: 100 - Math.abs(index - 3),
        pointerEvents: pos.clickable ? "auto" : "none",
        transform: `
          translateX(${pos.x}px)
          translateY(${pos.y}px)
          translateZ(${pos.z}px)
          rotateY(${pos.rotateY}deg)
        `
      });
    });
  }

  rotate(direction) {
    if (this.popoutOpen) return;

    this.cards.forEach((card, index) => {
      const newIndex =
        direction === "next"
          ? (index - 1 + this.cards.length) % this.cards.length
          : (index + 1) % this.cards.length;

      const pos = positions[newIndex];

      gsap.to(card, {
        height: pos.height,
        opacity: pos.opacity,
        clipPath: pos.clip,
        zIndex: 100 - Math.abs(newIndex - 3),
        pointerEvents: pos.clickable ? "auto" : "none",
        duration: 0.55,
        ease: "power2.out"
      });

      gsap.to(card, {
        transform: `
          translateX(${pos.x}px)
          translateY(${pos.y}px)
          translateZ(${pos.z}px)
          rotateY(${pos.rotateY}deg)
        `,
        duration: 0.55,
        ease: "power2.out"
      });
    });

    if (direction === "next") {
      const firstCard = this.cards.shift();
      this.cards.push(firstCard);
      this.track.appendChild(firstCard);
    } else {
      const lastCard = this.cards.pop();
      this.cards.unshift(lastCard);
      this.track.prepend(lastCard);
    }

    setTimeout(() => this.updateDots(), 300);
  }

  goToIndex(targetIndex) {
    const currentCard = this.cards[3];
    const currentTitle = currentCard?.dataset.title;
    const currentIndex = this.getOriginalIndexByTitle(currentTitle);

    if (currentIndex === targetIndex) return;

    let steps = targetIndex - currentIndex;
    const total = this.dotsWrap.querySelectorAll(".slider-dot").length;

    if (steps > total / 2) steps -= total;
    if (steps < -total / 2) steps += total;

    const direction = steps > 0 ? "prev" : "next";
    const count = Math.abs(steps);

    for (let i = 0; i < count; i++) {
      setTimeout(() => this.rotate(direction), i * 180);
    }
  }

  openPopout(card) {
    if (this.popoutOpen) return;

    const img = card.querySelector(".card-image img");
    const title = card.querySelector(".card-head h3");
    const index = card.querySelector(".card-head span");
    const desc = card.querySelector(".card-body p");

    this.popoutImg.src = img ? img.src : "";
    this.popoutImg.alt = img ? img.alt : "";
    this.popoutTitle.textContent = title ? title.textContent : "";
    this.popoutIndex.textContent = index ? index.textContent : "";
    this.popoutDesc.textContent = desc ? desc.textContent : "";

    this.popoutOpen = true;
    this.track.classList.add("blurred");
    this.backdrop.classList.add("active");
    this.popout.classList.add("active");
    this.popout.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    this.stopAutoSlide();
  }

  closePopout() {
    this.popoutOpen = false;
    this.track.classList.remove("blurred");
    this.backdrop.classList.remove("active");
    this.popout.classList.remove("active");
    this.popout.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    this.startAutoSlide();
  }

  startAutoSlide() {
    this.stopAutoSlide();
    this.autoSlide = setInterval(() => {
      if (!this.isDragging && !this.popoutOpen) {
        this.rotate("next");
      }
    }, this.autoDelay);
  }

  stopAutoSlide() {
    if (this.autoSlide) {
      clearInterval(this.autoSlide);
      this.autoSlide = null;
    }
  }

  restartAutoSlide() {
    this.stopAutoSlide();
    this.startAutoSlide();
  }

  attachEvents() {
    this.cards.forEach((card) => {
      card.addEventListener("click", () => {
        if (!this.isDragging && !this.popoutOpen && card.style.pointerEvents !== "none") {
          this.openPopout(card);
        }
      });
    });

    this.popoutClose.addEventListener("click", () => this.closePopout());
    this.backdrop.addEventListener("click", () => this.closePopout());

    this.container.addEventListener("mouseenter", () => this.stopAutoSlide());
    this.container.addEventListener("mouseleave", () => {
      if (!this.popoutOpen) this.startAutoSlide();
    });

    this.container.addEventListener("mousedown", (e) => this.handleDragStart(e));
    this.container.addEventListener("touchstart", (e) => this.handleDragStart(e), { passive: false });

    document.addEventListener("mousemove", (e) => this.handleDragMove(e));
    document.addEventListener("touchmove", (e) => this.handleDragMove(e), { passive: false });

    document.addEventListener("mouseup", () => this.handleDragEnd());
    document.addEventListener("touchend", () => this.handleDragEnd());

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.popoutOpen) {
        this.closePopout();
      } else if (e.key === "ArrowLeft" && !this.popoutOpen) {
        this.rotate("prev");
        this.restartAutoSlide();
      } else if (e.key === "ArrowRight" && !this.popoutOpen) {
        this.rotate("next");
        this.restartAutoSlide();
      }
    });
  }

  handleDragStart(e) {
    if (this.popoutOpen) return;

    this.isDragging = true;
    this.container.classList.add("dragging");
    this.startX = e.type.includes("mouse") ? e.clientX : e.touches[0].clientX;
    this.dragDistance = 0;
    this.processedSteps = 0;
    this.stopAutoSlide();
  }

  handleDragMove(e) {
    if (!this.isDragging || this.popoutOpen) return;

    e.preventDefault();
    const currentX = e.type.includes("mouse") ? e.clientX : e.touches[0].clientX;
    this.dragDistance = currentX - this.startX;

    const steps = Math.floor(Math.abs(this.dragDistance) / this.threshold);

    if (steps > this.processedSteps) {
      const direction = this.dragDistance > 0 ? "prev" : "next";
      this.rotate(direction);
      this.processedSteps = steps;
    }
  }

  handleDragEnd() {
    if (!this.isDragging) return;
    this.isDragging = false;
    this.container.classList.remove("dragging");
    if (!this.popoutOpen) this.startAutoSlide();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new CircularSlider();
});


    // ==================== INDUSTRIES ACCORDION ====================
    function initIndustriesAccordion() {
        const industryItems = document.querySelectorAll('.industry-item');
        const industriesMainImage = document.getElementById('industriesMainImage');

        if (!industryItems.length || !industriesMainImage) return;

        function activateItem(item) {
            industryItems.forEach((otherItem) => {
                otherItem.classList.remove('is-active');
                const otherToggle = otherItem.querySelector('.industry-toggle');
                if (otherToggle) otherToggle.textContent = '+';
            });

            item.classList.add('is-active');

            const toggle = item.querySelector('.industry-toggle');
            if (toggle) toggle.textContent = '×';

            const newImage = item.getAttribute('data-image');
            const newAlt = item.getAttribute('data-alt') || 'Industry image';

            if (newImage) {
                industriesMainImage.src = newImage;
                industriesMainImage.alt = newAlt;
            }
        }

        industryItems.forEach((item, index) => {
            const trigger = item.querySelector('.industry-trigger');
            if (!trigger) return;

            trigger.addEventListener('click', () => {
                const isActive = item.classList.contains('is-active');

                if (isActive) {
                    item.classList.remove('is-active');
                    const toggle = item.querySelector('.industry-toggle');
                    if (toggle) toggle.textContent = '+';
                    return;
                }

                activateItem(item);
            });

            if (index === 0 && !document.querySelector('.industry-item.is-active')) {
                activateItem(item);
            }
        });
    }

    // ==================== EVENTS FEED ====================
    function initEventsSection() {
        const track = document.getElementById('eventsTrack');
        if (!track) return;

        const mockEvents = [
            {
                title: 'Vastiq at Security Expo 2024',
                excerpt: 'Join us at the premier security technology exhibition showcasing our latest VAST.NXT.AI innovations.',
                date: 'March 15, 2024',
                image: 'assets/event-1.png',
                link: 'https://vastiq.blogspot.com/'
            },
            {
                title: 'Smart Building Integration Workshop',
                excerpt: 'Hands-on workshop on integrating modern building automation systems with our expert engineers.',
                date: 'February 28, 2024',
                image: 'assets/event-2.png',
                link: 'https://vastiq.blogspot.com/'
            },
            {
                title: 'AI in Security Industry Roundtable',
                excerpt: 'Industry leaders discuss the future of AI-powered security systems and threat detection.',
                date: 'January 20, 2024',
                image: 'assets/event-3.png',
                link: 'https://vastiq.blogspot.com/'
            },
            {
                title: 'ELV Systems Masterclass',
                excerpt: 'Deep dive into extra-low voltage systems design and implementation best practices.',
                date: 'December 10, 2023',
                image: 'assets/event-4.png',
                link: 'https://vastiq.blogspot.com/'
            },
            {
                title: 'Command Centre Design Summit',
                excerpt: 'Learn the latest trends in operations center design and video wall technology.',
                date: 'November 15, 2023',
                image: 'assets/event-5.png',
                link: 'https://vastiq.blogspot.com/'
            },
            {
                title: 'Critical Infrastructure Protection',
                excerpt: 'Webinar on securing critical infrastructure with integrated security solutions.',
                date: 'October 22, 2023',
                image: 'assets/event-6.png',
                link: 'https://vastiq.blogspot.com/'
            }
        ];

        function renderEvents(events) {
            track.innerHTML = events
                .map(
                    (event) => `
                    <article class="event-card">
                        <div class="event-card-image">
                            <img src="${event.image}" alt="${event.title}" loading="lazy">
                        </div>
                        <div class="event-card-content">
                            <span class="event-card-date">${event.date}</span>
                            <h3 class="event-card-title">${event.title}</h3>
                            <p class="event-card-excerpt">${event.excerpt}</p>
                            <a href="${event.link}" target="_blank" rel="noopener noreferrer" class="event-card-link">Read More</a>
                        </div>
                    </article>
                `
                )
                .join('');
        }

        async function fetchEvents() {
            try {
                const response = await fetch('https://vastiq.blogspot.com/feeds/posts/default?alt=json&max-results=6');

                if (!response.ok) throw new Error('Fetch failed');

                const data = await response.json();
                const posts = data.feed?.entry || [];

                if (!posts.length) {
                    renderEvents(mockEvents);
                    return;
                }

                const events = posts.map((post, i) => {
                    const title = post.title?.$t || 'Event';
                    const content = post.content?.$t || '';
                    const excerpt = content.replace(/<[^>]*>/g, '').trim().substring(0, 110) + '...';
                    const published = new Date(post.published.$t);
                    const date = published.toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    });
                    const link =
                        post.link?.find((l) => l.rel === 'alternate')?.href || 'https://vastiq.blogspot.com/';

                    return {
                        title,
                        excerpt,
                        date,
                        image: `assets/event-${(i % 6) + 1}.png`,
                        link
                    };
                });

                renderEvents(events);
            } catch (error) {
                console.log('Using mock events data');
                renderEvents(mockEvents);
            }
        }

        setTimeout(fetchEvents, 600);
    }

  function initEventStack() {
    if (CONFIG.reducedMotion) return;

    const eventStack = document.querySelector('.events-stack');
    if (!eventStack) return;

    const cards = Array.from(eventStack.querySelectorAll('.event-stack-card'));
    if (!cards.length) return;

    let ticking = false;

    function clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    function getStickyTop() {
        const firstCard = cards[0];
        if (!firstCard) return 110;
        const top = parseFloat(getComputedStyle(firstCard).top);
        return Number.isFinite(top) ? top : 110;
    }

    function getCardHeight() {
        const inner = cards[0]?.querySelector('.event-stack-card-inner');
        if (!inner) return 620;
        return inner.getBoundingClientRect().height || 620;
    }

    function setDesktopHeight() {
        if (window.innerWidth < 1024) {
            eventStack.style.height = '';
            return;
        }

        const cardHeight = getCardHeight();
        const stickyTop = getStickyTop();
        const visiblePeek = Math.min(64, window.innerHeight * 0.08);
        const advance = Math.max(260, cardHeight - visiblePeek);
        const totalHeight = stickyTop + cardHeight + (advance * (cards.length - 1)) + 180;

        eventStack.style.height = `${Math.ceil(totalHeight)}px`;
    }

    function resetMobileState() {
        cards.forEach((card, i) => {
            card.style.transform = 'none';
            card.style.opacity = '1';
            card.style.zIndex = String(i + 1);
        });
    }

    function updateEventCards() {
        ticking = false;

        if (window.innerWidth < 1024) {
            resetMobileState();
            return;
        }

        setDesktopHeight();

        const rect = eventStack.getBoundingClientRect();
        const totalScrollable = Math.max(1, eventStack.offsetHeight - window.innerHeight);
        const progress = clamp((-rect.top) / totalScrollable, 0, 1);
        const activeIndex = Math.min(cards.length - 1, Math.floor(progress * cards.length));

        cards.forEach((card, i) => {
            let translateY = 0;
            let scale = 1;
            let opacity = 1;
            let zIndex = 1;

            if (i < activeIndex) {
                const passed = activeIndex - i;
                translateY = -8 * passed;
                scale = 1 - (0.015 * passed);
                opacity = Math.max(0.56, 1 - (0.13 * passed));
                zIndex = 20 + i;
           } else if (i === activeIndex) {
    translateY = 0;
    scale = 1;
    opacity = 1;
    zIndex = 60;
} else {
    const upcoming = i - activeIndex;
    translateY = 18 * upcoming;
    scale = 1;
    opacity = 1;
    zIndex = 80 - upcoming;
}

            card.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`;
            card.style.opacity = String(opacity);
            card.style.zIndex = String(zIndex);
        });
    }

    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateEventCards);
            ticking = true;
        }
    }

    setDesktopHeight();
    updateEventCards();

    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', () => {
        setDesktopHeight();
        requestTick();
    });
    window.addEventListener('load', () => {
        setDesktopHeight();
        requestTick();
    });
}
    // ==================== CONTACT FORM ====================
    function initContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(form);
            const data = Object.fromEntries(formData);

            console.log('Contact form submitted:', data);
            alert('Thank you for your message! We will get back to you soon.');
            form.reset();
        });
    }

    // ==================== SMOOTH SCROLL ====================
function initSmoothScroll() {
    if (typeof Lenis === 'undefined' || CONFIG.reducedMotion) return;

    const lenis = new Lenis({
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 1,
        lerp: 0.065
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();

            const header = document.getElementById('header');
            const headerHeight = header ? header.offsetHeight : 0;
            const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;

            lenis.scrollTo(targetTop, {
                offset: 0,
                immediate: false,
                duration: 1.2
            });
        });
    });
}
    // ==================== NAV ACTIVE STATE ====================
    function initNavActiveState() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        if (!sections.length || !navLinks.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute('id');

                        navLinks.forEach((link) => {
                            link.classList.remove('active');
                            if (link.getAttribute('href') === `#${id}`) {
                                link.classList.add('active');
                            }
                        });
                    }
                });
            },
            {
                root: null,
                rootMargin: '-40% 0px -40% 0px',
                threshold: 0
            }
        );

        sections.forEach((section) => observer.observe(section));
    }

    // ==================== CHATBOT POPUP ====================
    function initChatbotPopup() {
        const toggle = document.getElementById('chatbotToggle');
        const panel = document.getElementById('chatbotPanel');
        const close = document.getElementById('chatbotClose');

        if (!toggle || !panel || !close) return;

        const openChat = () => {
            panel.classList.add('active');
            panel.setAttribute('aria-hidden', 'false');
        };

        const closeChat = () => {
            panel.classList.remove('active');
            panel.setAttribute('aria-hidden', 'true');
        };

        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            const isOpen = panel.classList.contains('active');
            if (isOpen) closeChat();
            else openChat();
        });

        close.addEventListener('click', closeChat);

        document.addEventListener('click', (e) => {
            const clickedInsidePanel = panel.contains(e.target);
            const clickedToggle = toggle.contains(e.target);

            if (!clickedInsidePanel && !clickedToggle) {
                closeChat();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeChat();
            }
        });
    }

// ==================== Hero Hover glow Effect ====================

const cards = document.querySelectorAll(".cardVM");

cards.forEach(card => {
    card.addEventListener("mousemove", e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty("--x", `${x}px`);
        card.style.setProperty("--y", `${y}px`);
    });
});


// ==================== INDUSTRY ====================

const teamMembers = [
    {
        name: "Healthcare",
        role: "Vastiq supports hospitals and medical facilities with integrated security, monitoring and ELV systems that enhance patient safety, protect critical assets and ensure reliable, compliant operations."
    },
    {
        name: "City Infrastructure",
        role: "We provide smart security and ELV solutions for city assets, supporting safer public spaces, efficient operations and future-ready urban infrastructure."
    },
    {
        name: "Manufacturing",
        role: "Vastiq secures production facilities with advanced monitoring, perimeter protection and digital integration that improve safety, visibility and operational continuity across industrial environments."
    },
    {
        name: "Education",
        role: "We deliver campus-wide security and digital infrastructure for schools and universities, enabling safer learning environments through intelligent surveillance, access control and centralised management."
    },
    {
        name: "Railway",
        role: "We enhance railway safety through surveillance, access control and digital monitoring systems designed for stations, depots and operational corridors."
    },
    {
        name: "Automotive",
        role: "Vastiq equips automotive plants, service hubs and distribution networks with reliable surveillance and integrated security that protect high-value assets and streamline facility management."
    }
];

const sectorCards = document.querySelectorAll(".sector-card");
const dots = document.querySelectorAll(".dot");
const memberName = document.querySelector(".member-name");
const memberRole = document.querySelector(".member-role");

let currentIndex = 0;
let isAnimating = false;
let autoSlide;

function updateCarousel(index) {
    if (isAnimating) return;
    isAnimating = true;

    currentIndex = (index + sectorCards.length) % sectorCards.length;

    sectorCards.forEach((card, i) => {
        card.classList.remove("center", "up-1", "down-1");

        const prevIndex = (currentIndex - 1 + sectorCards.length) % sectorCards.length;
        const nextIndex = (currentIndex + 1) % sectorCards.length;

        if (i === currentIndex) {
            card.classList.add("center");
        } else if (i === prevIndex) {
            card.classList.add("up-1");
        } else if (i === nextIndex) {
            card.classList.add("down-1");
        }
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentIndex);
    });

    memberName.style.opacity = "0";
    memberRole.style.opacity = "0";

    setTimeout(() => {
        memberName.textContent = teamMembers[currentIndex].name;
        memberRole.textContent = teamMembers[currentIndex].role;
        memberName.style.opacity = "1";
        memberRole.style.opacity = "1";
    }, 180);

    setTimeout(() => {
        isAnimating = false;
    }, 650);
}

function startAutoSlide() {
    autoSlide = setInterval(() => {
        updateCarousel(currentIndex + 1);
    }, 4000);
}

function resetAutoSlide() {
    clearInterval(autoSlide);
    startAutoSlide();
}

dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
        updateCarousel(i);
        resetAutoSlide();
    });
});

sectorCards.forEach((card, i) => {
    card.addEventListener("click", () => {
        updateCarousel(i);
        resetAutoSlide();
    });
});

updateCarousel(0);
startAutoSlide();

// ==================== solution Hover glow Effect ====================


const solutionCards = document.querySelectorAll(".solution-card-inner");

solutionCards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty("--x", `${x}px`);
        card.style.setProperty("--y", `${y}px`);
    });
});


// ==================== Event Hover glow Effect ====================

const eventGlowBoxes = document.querySelectorAll(".event-stack-content");

eventGlowBoxes.forEach((box) => {
    box.addEventListener("mousemove", (e) => {
        const rect = box.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        box.style.setProperty("--x", `${x}px`);
        box.style.setProperty("--y", `${y}px`);
    });
});


// ==================== Popout Hover glow Effect ====================
const popout = document.getElementById("cardPopout");

popout.addEventListener("mousemove", (e) => {
    const rect = popout.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    popout.style.setProperty("--x", `${x}px`);
    popout.style.setProperty("--y", `${y}px`);
});

// ==================== merquee Hover glow Effect ====================

document.querySelectorAll(".work-card-content").forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        card.style.setProperty("--x", x + "%");
        card.style.setProperty("--y", y + "%");
    });
});


document.addEventListener("DOMContentLoaded", function () {
  const btn = document.getElementById("simpleChatBtn");
  const box = document.getElementById("simpleChatBox");
  const close = document.getElementById("simpleChatClose");

  if (!btn || !box || !close) return;

  btn.addEventListener("click", function () {
    box.classList.toggle("active");
  });

  close.addEventListener("click", function () {
    box.classList.remove("active");
  });

  document.addEventListener("click", function (e) {
    if (!box.contains(e.target) && !btn.contains(e.target)) {
      box.classList.remove("active");
    }
  });
});

})();






