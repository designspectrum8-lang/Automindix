// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {

    // Destructure Motion JS methods
    const { animate, inView, scroll, hover } = window.Motion;

    // Mobile Navbar Toggler
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        
        // Close menu when clicking on any link
        const navAnchors = navLinks.querySelectorAll('a');
        navAnchors.forEach(anchor => {
            anchor.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
                navToggle.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    }

    // 1. Initial Load Animations (Hero)
    animate(".badge-anim",
        { opacity: [0, 1], y: [20, 0] },
        { duration: 0.8, easing: "ease-out" }
    );

    animate(".title-anim",
        { opacity: [0, 1], y: [30, 0] },
        { duration: 0.8, delay: 0.1, easing: "ease-out" }
    );

    animate(".subtitle-anim",
        { opacity: [0, 1], y: [30, 0] },
        { duration: 0.8, delay: 0.2, easing: "ease-out" }
    );

    animate(".cta-anim",
        { opacity: [0, 1], y: [30, 0] },
        { duration: 0.8, delay: 0.3, easing: "ease-out" }
    );

    // 2. Scroll Triggers (Fade in and slide up)
    inView(".logo-anim", (info) => {
        animate(info.target, { opacity: [0, 1] }, { duration: 1 });
    });

    inView(".title-anim", (info) => {
        animate(info.target, { opacity: [0, 1], y: [30, 0] }, { duration: 0.8 });
    });

    inView(".subtitle-anim", (info) => {
        animate(info.target, { opacity: [0, 1], y: [30, 0] }, { duration: 0.8, delay: 0.1 });
    });

    const cards = document.querySelectorAll('.card-anim');
    cards.forEach((card) => {
        inView(card, () => {
            const rawDelay = card.style.animationDelay;
            const delay = rawDelay ? parseFloat(rawDelay) : 0;
            animate(card, { opacity: [0, 1], y: [40, 0] }, { duration: 0.6, delay: delay });
        });
    });

    const pills = document.querySelectorAll('.pill-anim');
    pills.forEach((pill, index) => {
        inView(pill, () => {
            // Stagger animation based on intrinsic index for the pill rows
            const delay = (index % 4) * 0.1;
            animate(pill, { opacity: [0, 1], scale: [0.8, 1] }, { duration: 0.4, delay: delay });
        });
    });

    // 3. Navbar Sticky Effect
    scroll(({ y }) => {
        const nav = document.getElementById('navbar');
        if (nav) {
            if (y.current > 50) {
                nav.style.background = 'rgba(17, 17, 17, 0.9)';
                nav.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
                nav.style.padding = '4px 8px 4px 20px'; // slight shrink
            } else {
                nav.style.background = 'rgba(17, 17, 17, 0.7)';
                nav.style.boxShadow = 'none';
                nav.style.padding = '8px 12px 8px 24px';
            }
        }
    });

    // 4. Interactive Works Section Logic
    const workItems = document.querySelectorAll('.work-item');
    const previewImgs = document.querySelectorAll('.preview-img');

    workItems.forEach(item => {
        // Handle both hover and click for robust UX
        const activateItem = () => {
            // Remove active class from all
            workItems.forEach(w => w.classList.remove('active'));
            previewImgs.forEach(p => p.style.display = 'none');

            // Add to current
            item.classList.add('active');
            const targetId = item.getAttribute('data-target');
            const targetImg = document.getElementById(targetId);

            if (targetImg) {
                targetImg.style.display = 'flex';
                // Animate the image coming in
                animate(targetImg, { opacity: [0, 1], scale: [0.95, 1] }, { duration: 0.4 });
            }
        };

        item.addEventListener('mouseenter', activateItem);
        item.addEventListener('click', activateItem);
    });

    // 5. FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Toggle current
            item.classList.toggle('active');
        });
    });

    // Remove empty styles used for delay to keep DOM clean
    cards.forEach(card => card.style.animationDelay = '');

    // 6. Pipeline Highlight Cycler (Smart Automation)
    const pipelineSteps = document.querySelectorAll('.t-step');
    if (pipelineSteps.length > 0) {
        let currentStep = 0;

        setInterval(() => {
            // Remove active class from all
            pipelineSteps.forEach(step => step.classList.remove('active'));

            // Add active to current
            pipelineSteps[currentStep].classList.add('active');

            // Increment and loop
            currentStep = (currentStep + 1) % pipelineSteps.length;
        }, 2000); // Change every 2 seconds
    }

    // 8. Services DepthDeck Carousel Logic
    const serviceCards = document.querySelectorAll('.service-card');
    const cNext = document.getElementById('c-next');
    const cPrev = document.getElementById('c-prev');

    if (serviceCards.length > 0) {
        let activeIdx = 0;
        const total = serviceCards.length;

        function updateCarousel() {
            serviceCards.forEach((card, i) => {
                let offset = i - activeIdx;
                if (offset > 4) offset -= total;
                if (offset < -4) offset += total;
                const absOffset = Math.abs(offset);
                const x = offset * 220;
                const z = absOffset * -150;
                const rotateY = offset * -15;
                const scale = 1 - (absOffset * 0.1);
                const opacity = 1 - (absOffset * 0.3);
                card.style.transform = `translateX(${x}px) translateZ(${z}px) rotateY(${rotateY}deg) scale(${scale})`;
                card.style.opacity = opacity > 0 ? opacity : 0;
                card.style.zIndex = 100 - absOffset;
                card.style.pointerEvents = absOffset === 0 ? 'auto' : 'none';
            });
        }
        updateCarousel();
        cNext?.addEventListener('click', () => { activeIdx = (activeIdx + 1) % total; updateCarousel(); });
        cPrev?.addEventListener('click', () => { activeIdx = (activeIdx - 1 + total) % total; updateCarousel(); });
        serviceCards.forEach((card, i) => { card.addEventListener('click', () => { activeIdx = i; updateCarousel(); }); });
    }

    // 9. Code Typer functionality (Restored)
    const codeTyper = document.getElementById('code-typer');
    if (codeTyper) {
        const lines = [
            '<span class="c-keyword">Class</span> ChatBot {',
            '  address public owner;',
            '  int private response;',
            '  <span class="c-keyword">constructor</span>() {',
            '    owner = msg.sender;',
            '  }',
            '}'
        ];
        let lineIdx = 0;
        let charIdx = 0;
        function type() {
            if (lineIdx < lines.length) {
                const currentLine = lines[lineIdx];
                if (charIdx < currentLine.length) {
                    codeTyper.innerHTML = lines.slice(0, lineIdx).join('<br>') + '<br>' + currentLine.slice(0, charIdx) + '<span class="typing-cursor"></span>';
                    charIdx++;
                    setTimeout(type, 50);
                } else {
                    lineIdx++;
                    charIdx = 0;
                    setTimeout(type, 500);
                }
            }
        }
        // Start typing when the card scrolls into view
        inView(codeTyper, () => {
            type();
        });
    }

    // 10. Industries 3D Draggable Carousel Logic
    const indWrapper = document.getElementById('industries-drag-wrapper');
    const indCards = document.querySelectorAll('.ind-card');

    if (indWrapper && indCards.length > 0) {
        let isDragging = false;
        let startX = 0;
        let currentX = 0;
        let targetX = 0;

        let cardWidth = window.innerWidth <= 768 ? 240 : 300;
        let gap = 40;
        let itemWidth = cardWidth + gap;
        let maxScroll = (indCards.length - 1) * itemWidth;

        // Recalculate on resize
        window.addEventListener('resize', () => {
            cardWidth = window.innerWidth <= 768 ? 240 : 300;
            itemWidth = cardWidth + gap;
            maxScroll = (indCards.length - 1) * itemWidth;
        });

        const onDown = (x) => {
            isDragging = true;
            startX = x;
            indWrapper.style.cursor = 'grabbing';
        };

        const onUp = () => {
            if (isDragging) {
                isDragging = false;
                indWrapper.style.cursor = 'grab';
                // Snap to nearest card
                targetX = Math.round(targetX / itemWidth) * itemWidth;
                targetX = Math.max(0, Math.min(targetX, maxScroll));
            }
        };

        const onMove = (x) => {
            if (!isDragging) return;
            const walk = (startX - x) * 1.5;
            targetX += walk;
            startX = x;

            // Allow slight rubber banding at edges
            if (targetX < -itemWidth) targetX = -itemWidth;
            if (targetX > maxScroll + itemWidth) targetX = maxScroll + itemWidth;
        };

        indWrapper.addEventListener('mousedown', (e) => onDown(e.pageX));
        window.addEventListener('mouseup', onUp);
        window.addEventListener('mousemove', (e) => onMove(e.pageX));

        indWrapper.addEventListener('touchstart', (e) => onDown(e.touches[0].pageX), { passive: true });
        window.addEventListener('touchend', onUp);
        window.addEventListener('touchmove', (e) => onMove(e.touches[0].pageX), { passive: true });

        function animateCarousel() {
            // Smooth lerp for momentum
            currentX += (targetX - currentX) * 0.08;

            indCards.forEach((card, i) => {
                const cardBaseX = i * itemWidth;
                const dist = cardBaseX - currentX;
                const normalizedDist = dist / itemWidth;

                // Create a perfect cylindrical curve using Sine and Cosine
                const anglePerCard = 30; // degrees
                let angle = normalizedDist * anglePerCard;

                // Cap the angle so they don't wrap all the way around and overlap strangely on the back
                angle = Math.max(-85, Math.min(85, angle));

                const angleRad = angle * (Math.PI / 180);

                // Elliptical radii to compress horizontal gap while maintaining depth
                const radiusX = window.innerWidth <= 768 ? 400 : 500;
                const radiusZ = window.innerWidth <= 768 ? 500 : 600;

                const translateX = radiusX * Math.sin(angleRad);
                const translateZ = radiusZ * Math.cos(angleRad) - radiusZ;
                const rotateY = -angle;

                const absDist = Math.abs(normalizedDist);
                let zIndex = 100 - Math.round(absDist * 10);

                card.style.transform = `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg)`;
                card.style.zIndex = zIndex;

                // Fade out cards that go too far back on the cylinder
                let opacity = 1 - (absDist * 0.25);
                card.style.opacity = Math.max(0, opacity);
            });

            requestAnimationFrame(animateCarousel);
        }

        animateCarousel();
    }

    // 11. Focus Slice Carousel (AI Agents) Logic
    const focusContainer = document.getElementById('focus-carousel-container');
    if (focusContainer) {
        const agents = [
            {
                id: 'openclaw',
                title: 'OpenClaw',
                subtitle: 'OpenClaw is an open-source, self-hosted AI framework designed to run autonomously in the background of your daily life. It doesn\'t just chat; it executes multi-step real-world tasks across your favorite apps and software while you sleep.',
                img: 'assets/images/slider-openclaw-new.jpg',
                base64: '',
                link: '#openclaw'
            },
            {
                id: 'hermes',
                title: 'Hermes Agent',
                subtitle: 'Hermes Agent is a persistent, autonomous AI worker designed to live on your server or device and handle your workflows around the clock. Built by the expert model trainers at Nous Research, it is not a rigid coding copilot or a simple chatbot wrapper—it is an evolving virtual employee',
                img: 'assets/images/slider-hermes-new.jpg',
                base64: '',
                link: '#hermes'
            },
            {
                id: 'claude',
                title: 'Claude Code',
                subtitle: 'Anthropic\'s official agentic AI coding tool that integrates directly into your terminal, IDE, desktop app, and browser. Unlike standard AI autocomplete features that suggest a single line of text, Claude Code operates at the project level—autonomously reading codebases, planning multi-file refactors, running local tests, and committing finished code',
                img: 'assets/images/slider-claude-new.jpg',
                base64: '',
                link: '#claude'
            },
            {
                id: 'codex',
                title: 'Codex',
                subtitle: 'OpenAI Codex is an advanced agentic workspace and AI model family designed to autonomously handle complex, multi-step engineering and professional knowledge workflows. While it originally launched as a simple code-completion engine, it has evolved into a comprehensive system—accessible via web, API, desktop, and IDE apps—that acts like an autonomous digital employee capable of managing whole software lifecycles.',
                img: 'assets/images/slider-codex.jpg',
                base64: '',
                link: '#codex'
            }
        ];

        let activeIndex = 0;
        let isAnimating = false;
        const slices = [];

        // Build slices dynamically
        agents.forEach((agent, index) => {
            const slice = document.createElement('div');
            slice.className = `focus-slice ${index === activeIndex ? 'active' : ''}`;
            slice.setAttribute('data-index', index);

            const sliceBg = document.createElement('div');
            sliceBg.className = 'focus-slice-bg';
            
            // Prefer base64 image data to prevent any flash of unstyled content
            if (agent.base64) {
                sliceBg.style.backgroundImage = `url('${agent.base64}')`;
            } else {
                sliceBg.style.backgroundImage = `url('${agent.img}')`;
            }

            const overlay = document.createElement('div');
            overlay.className = 'focus-slice-overlay';

            const content = document.createElement('div');
            content.className = 'focus-slice-content';

            const textContainer = document.createElement('div');
            textContainer.className = 'focus-slice-text';

            const title = document.createElement('h3');
            title.className = 'focus-slice-title';
            title.textContent = agent.title;

            const subtitle = document.createElement('p');
            subtitle.className = 'focus-slice-subtitle';
            subtitle.textContent = agent.subtitle;

            textContainer.appendChild(title);
            textContainer.appendChild(subtitle);

            const btn = document.createElement('a');
            btn.className = 'focus-slice-btn';
            btn.href = agent.link;
            btn.innerHTML = '<i class="ph ph-arrow-up-right"></i>';
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
            });

            content.appendChild(textContainer);
            content.appendChild(btn);
            overlay.appendChild(content);

            slice.appendChild(sliceBg);
            slice.appendChild(overlay);
            focusContainer.appendChild(slice);
            slices.push(slice);

            // Click listener
            slice.addEventListener('click', () => {
                if (isAnimating || index === activeIndex) return;
                setActiveSlice(index);
            });
        });

        function setActiveSlice(index) {
            isAnimating = true;
            activeIndex = index;

            slices.forEach((s, idx) => {
                if (idx === index) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });

            // Brief animation lock matching duration
            setTimeout(() => {
                isAnimating = false;
            }, 600);
        }

        // Desktop Scroll Wheel Navigation
        let lastScrollTime = 0;
        focusContainer.addEventListener('wheel', (e) => {
            const now = Date.now();
            if (now - lastScrollTime < 250 || isAnimating) return;

            const threshold = 15;
            const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
            if (Math.abs(delta) < threshold) return;

            // Only navigate if carousel is fully visible and hovered
            lastScrollTime = now;
            if (delta > 0) {
                if (activeIndex < agents.length - 1) {
                    e.preventDefault();
                    setActiveSlice(activeIndex + 1);
                }
            } else {
                if (activeIndex > 0) {
                    e.preventDefault();
                    setActiveSlice(activeIndex - 1);
                }
            }
        }, { passive: false });

        // Mobile Swipe Navigation
        let startX = 0;
        let startY = 0;
        focusContainer.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        }, { passive: true });

        focusContainer.addEventListener('touchend', (e) => {
            if (isAnimating) return;
            const endX = e.changedTouches[0].clientX;
            const endY = e.changedTouches[0].clientY;
            
            const deltaX = startX - endX;
            const deltaY = startY - endY;
            const threshold = 50;

            const isMobile = window.innerWidth < 1024;
            
            if (isMobile) {
                // Vertical swipes on mobile
                if (Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > threshold) {
                    if (deltaY > 0 && activeIndex < agents.length - 1) {
                        setActiveSlice(activeIndex + 1);
                    } else if (deltaY < 0 && activeIndex > 0) {
                        setActiveSlice(activeIndex - 1);
                    }
                }
            } else {
                // Horizontal swipes on desktop
                if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > threshold) {
                    if (deltaX > 0 && activeIndex < agents.length - 1) {
                        setActiveSlice(activeIndex + 1);
                    } else if (deltaX < 0 && activeIndex > 0) {
                        setActiveSlice(activeIndex - 1);
                    }
                }
            }
        }, { passive: true });
    }

});
