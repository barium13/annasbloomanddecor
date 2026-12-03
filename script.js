/* =========================================================
   ANNA'S BLOOM & DECOR
   SITE INTERACTIONS, GALLERY & DIRECT DM ORDERING
========================================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* =====================================================
       HEADER & MOBILE MENU
    ====================================================== */

    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    function closeMenu() {
        if (!menuToggle || !navMenu) return;
        menuToggle.classList.remove('open');
        navMenu.classList.remove('open');
        document.body.classList.remove('menu-open');
        menuToggle.setAttribute('aria-expanded', 'false');
    }

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', (event) => {
            event.stopPropagation();
            const isOpen = navMenu.classList.toggle('open');
            menuToggle.classList.toggle('open', isOpen);
            document.body.classList.toggle('menu-open', isOpen);
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });

        document.addEventListener('click', (event) => {
            if (!navMenu.classList.contains('open')) return;
            if (navMenu.contains(event.target) || menuToggle.contains(event.target)) return;
            closeMenu();
        });

        window.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && navMenu.classList.contains('open')) {
                closeMenu();
                menuToggle.focus();
            }
        });
    }

    function updateHeader() {
        if (!header) return;
        header.classList.toggle('scrolled', window.scrollY > 36);
    }

    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();


    /* =====================================================
       DIRECT ORDER STYLE SELECTION & DM TEMPLATE
    ====================================================== */

    const selectedStyleBox = document.getElementById('selectedStyleBox');
    const selectedStyleName = document.getElementById('selectedStyleName');
    const clearSelectedStyle = document.getElementById('clearSelectedStyle');
    const copyTemplateBtn = document.getElementById('copyTemplateBtn');
    const copyTemplateStatus = document.getElementById('copyTemplateStatus');

    let selectedInspiration = '';

    function setSelectedStyle(label) {
        selectedInspiration = label || '';
        if (!selectedStyleBox || !selectedStyleName) return;

        if (selectedInspiration) {
            selectedStyleName.textContent = selectedInspiration;
            selectedStyleBox.hidden = false;
        } else {
            selectedStyleName.textContent = '';
            selectedStyleBox.hidden = true;
        }
    }

    if (clearSelectedStyle) {
        clearSelectedStyle.addEventListener('click', () => {
            setSelectedStyle('');
            if (copyTemplateStatus) copyTemplateStatus.textContent = '';
        });
    }

    function buildDmTemplate() {
        const styleLine = selectedInspiration
            ? `Style / Inspiration: ${selectedInspiration}`
            : 'Style / Occasion: ';

        return [
            "Hi Anna! I'd love to order some flowers:",
            styleLine,
            'Date needed: ',
            'Collection or local delivery: ',
            'Preferred colours: ',
            'Approximate budget: '
        ].join('\n');
    }

    if (copyTemplateBtn) {
        copyTemplateBtn.addEventListener('click', async () => {
            const template = buildDmTemplate();
            try {
                await navigator.clipboard.writeText(template);
                if (copyTemplateStatus) {
                    copyTemplateStatus.textContent = 'Copied! Paste into Instagram or TikTok DM.';
                }
                copyTemplateBtn.classList.add('copied');
                setTimeout(() => {
                    copyTemplateBtn.classList.remove('copied');
                }, 2600);
            } catch {
                if (copyTemplateStatus) {
                    copyTemplateStatus.textContent =
                        'Send us a DM at @annas_bloom_and_decor with your date, colours & budget.';
                }
            }
        });
    }


    /* =====================================================
       SMOOTH ANCHOR NAVIGATION & STYLE PRE-SELECTION
    ====================================================== */

    function scrollToTarget(target) {
        if (!target) return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({
            behavior: reduced ? 'auto' : 'smooth',
            block: 'start'
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (event) => {
            const href = anchor.getAttribute('href');
            if (!href || href === '#') return;

            let target = null;
            try {
                target = document.querySelector(href);
            } catch {
                return;
            }
            if (!target) return;

            event.preventDefault();
            closeMenu();

            const presetStyle = anchor.dataset.style;
            if (presetStyle) {
                setSelectedStyle(presetStyle);
            }

            scrollToTarget(target);

            try {
                history.replaceState(null, '', href);
            } catch {
                // Ignore history restrictions
            }
        });
    });


    /* =====================================================
       ACTIVE NAVIGATION (SCROLL SPY)
    ====================================================== */

    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const trackedSections = navLinks
        .map((link) => {
            const id = link.getAttribute('href')?.slice(1);
            return id ? document.getElementById(id) : null;
        })
        .filter(Boolean);

    function updateActiveNav() {
        if (!trackedSections.length) return;
        const headerOffset = (header ? header.offsetHeight : 82) + 80;
        const scrollPos = window.scrollY + headerOffset;

        let activeId = trackedSections[0].id;
        for (const section of trackedSections) {
            if (scrollPos >= section.offsetTop) {
                activeId = section.id;
            }
        }

        const contactSection = document.getElementById('contact');
        if (contactSection && scrollPos >= contactSection.offsetTop) {
            activeId = '';
        }

        navLinks.forEach((link) => {
            const matches = activeId && link.getAttribute('href') === `#${activeId}`;
            link.classList.toggle('active', Boolean(matches));
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    window.addEventListener('resize', updateActiveNav, { passive: true });
    updateActiveNav();


    /* =====================================================
       SCROLL TO TOP BUTTON
    ====================================================== */

    const scrollTopButton = document.getElementById('scrollTop');

    function updateScrollTopButton() {
        if (!scrollTopButton) return;
        scrollTopButton.classList.toggle('visible', window.scrollY > 520);
    }

    window.addEventListener('scroll', updateScrollTopButton, { passive: true });
    updateScrollTopButton();

    if (scrollTopButton) {
        scrollTopButton.addEventListener('click', () => {
            const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({
                top: 0,
                behavior: reduced ? 'auto' : 'smooth'
            });
        });
    }


    /* =====================================================
       SCROLL REVEAL OBSERVER
    ====================================================== */

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.1,
            rootMargin: '0px 0px -32px 0px'
        }
    );

    function observeReveals(root = document) {
        root.querySelectorAll('.reveal:not(.visible)').forEach((el) => {
            revealObserver.observe(el);
        });
    }

    observeReveals();


    /* =====================================================
       CURATED GALLERY (ALL 48 EXISTING PHOTOS) + LIGHTBOX
    ====================================================== */

    const GALLERY_ITEMS = [
        { id: 12, category: 'bouquets', title: 'Blush rose & gerbera luxury wrap' },
        { id: 32, category: 'gifts', title: 'Sage-green floral envelope gift' },
        { id: 41, category: 'weddings', title: 'Bridal & bridesmaid white bouquets' },
        { id: 7, category: 'hatboxes', title: 'Ivory rose & white bloom hatbox' },
        { id: 29, category: 'bouquets', title: 'Soft blush roses & carnations aqua pack' },
        { id: 36, category: 'gifts', title: 'Blush rose & eucalyptus floral handbag' },
        { id: 13, category: 'bouquets', title: 'Red rose & gold foliage luxury wrap' },
        { id: 38, category: 'weddings', title: 'White roses & eucalyptus bridal wrap' },
        { id: 48, category: 'weddings', title: 'Pink rose & carnation floral wreath' },
        { id: 6, category: 'hatboxes', title: 'Crimson red rose luxury hatbox' },
        { id: 37, category: 'gifts', title: 'Pink rose & gypsophila white floral bag' },
        { id: 40, category: 'weddings', title: 'White calla lilies & gypsophila display' },
        { id: 44, category: 'bouquets', title: 'Vibrant pink & ivory rose bouquet' },
        { id: 1, category: 'bouquets', title: 'Soft pink roses & gypsophila gift bag' },
        { id: 28, category: 'hatboxes', title: 'Bright magenta gerbera & rose hatbox' },
        { id: 35, category: 'bouquets', title: 'Sunset orange & yellow rose bouquet' },
        { id: 17, category: 'bouquets', title: 'Sunflower & white rose celebration wrap' },
        { id: 10, category: 'gifts', title: 'Romantic teddy bear & red rose gift box' },
        { id: 42, category: 'weddings', title: 'Ivory & soft blush rose bridal wrap' },
        { id: 47, category: 'bouquets', title: 'Magenta rose & anthurium statement bouquet' },
        { id: 39, category: 'gifts', title: 'Pastel pink rose floral handbag' },
        { id: 15, category: 'bouquets', title: 'Red rose & gold fern luxury bouquet' },
        { id: 34, category: 'bouquets', title: 'Pink & ivory gerbera rose aqua pack' },
        { id: 21, category: 'gifts', title: 'White rose & gypsophila floral handbag' },
        { id: 46, category: 'bouquets', title: 'Soft pink roses, lilies & gypsophila' },
        { id: 8, category: 'hatboxes', title: 'Luxury red roses in burgundy hatbox' },
        { id: 33, category: 'gifts', title: 'Pink & white gerbera blush gift box' },
        { id: 20, category: 'weddings', title: 'Ivory roses, lilies & white daisies' },
        { id: 26, category: 'bouquets', title: 'Hot pink gerbera & rose vibrant wrap' },
        { id: 31, category: 'bouquets', title: 'Blush gerbera & pink carnation bouquet' },
        { id: 14, category: 'gifts', title: 'Teddy bear & red rose keepsake box' },
        { id: 11, category: 'gifts', title: 'Pink floral handbag with lilac ribbon' },
        { id: 24, category: 'bouquets', title: 'Classic red roses with satin bow' },
        { id: 3, category: 'weddings', title: 'White roses & chamomile natural wrap' },
        { id: 45, category: 'bouquets', title: 'Pastel lilac, yellow & magenta gift box' },
        { id: 2, category: 'bouquets', title: 'Deep red gerberas & roses aqua pack' },
        { id: 16, category: 'bouquets', title: 'Soft pink & peach rose boutique wrap' },
        { id: 25, category: 'bouquets', title: 'Red gerbera & rose burgundy wrap' },
        { id: 27, category: 'bouquets', title: 'Bright pink & yellow rose wrap' },
        { id: 30, category: 'gifts', title: 'Peach & yellow rose polka-dot gift bag' },
        { id: 18, category: 'gifts', title: 'Red rose bouquet with mini keepsake bear' },
        { id: 19, category: 'bouquets', title: 'Pink gerbera & blush rose gift wrap' },
        { id: 22, category: 'bouquets', title: 'Sunshine yellow rose & gypsophila bouquet' },
        { id: 23, category: 'weddings', title: 'White gerberas & gypsophila ivory wrap' },
        { id: 5, category: 'bouquets', title: 'Red lilies & carnations gift bag' },
        { id: 9, category: 'hatboxes', title: 'Seasonal autumn floral table centrepiece' },
        { id: 43, category: 'weddings', title: 'White daisies & gypsophila botanical detail' },
        { id: 4, category: 'bouquets', title: 'Sunflower & eucalyptus hand-tied bouquet' }
    ];

    const grid = document.getElementById('galleryGrid');
    const filterContainer = document.getElementById('galleryFilters');
    const actionsContainer = document.getElementById('galleryActions');
    const loadMoreBtn = document.getElementById('galleryLoadMore');

    if (grid) {
        const PAGE_SIZE = 9;
        let activeFilter = 'all';
        let visibleCount = PAGE_SIZE;
        let currentList = GALLERY_ITEMS;
        let lightboxIndex = 0;

        if (filterContainer) {
            filterContainer.querySelectorAll('.filter-btn').forEach((btn) => {
                const filter = btn.dataset.filter;
                const count =
                    filter === 'all'
                        ? GALLERY_ITEMS.length
                        : GALLERY_ITEMS.filter((item) => item.category === filter).length;
                let badge = btn.querySelector('.filter-count');
                if (!badge) {
                    badge = document.createElement('span');
                    badge.className = 'filter-count';
                    btn.appendChild(badge);
                }
                badge.textContent = String(count);
            });
        }

        function getFilteredItems() {
            if (activeFilter === 'all') return GALLERY_ITEMS;
            return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
        }

        function renderGallery() {
            currentList = getFilteredItems();
            const itemsToRender = currentList.slice(0, visibleCount);

            grid.innerHTML = '';

            itemsToRender.forEach((item, index) => {
                const button = document.createElement('button');
                button.type = 'button';
                button.className = 'gallery-thumb reveal';
                button.dataset.listIndex = String(index);
                button.setAttribute('aria-label', `View ${item.title} (#${item.id})`);

                const img = document.createElement('img');
                img.src = `images/${item.id}.jpeg`;
                img.alt = item.title;
                img.loading = 'lazy';
                img.decoding = 'async';

                const caption = document.createElement('span');
                caption.className = 'gallery-thumb-caption';
                caption.innerHTML = `
                    <span>${item.title}</span>
                    <span class="gallery-thumb-badge">#${item.id}</span>
                `;

                button.appendChild(img);
                button.appendChild(caption);
                grid.appendChild(button);
            });

            observeReveals(grid);

            const remaining = currentList.length - itemsToRender.length;
            if (actionsContainer && loadMoreBtn) {
                if (remaining > 0) {
                    actionsContainer.hidden = false;
                    const nextBatch = Math.min(remaining, PAGE_SIZE);
                    loadMoreBtn.innerHTML = `
                        Show ${nextBatch} More (${remaining} remaining)
                        <i class="fa-solid fa-plus" aria-hidden="true"></i>
                    `;
                } else {
                    actionsContainer.hidden = true;
                }
            }
        }

        if (filterContainer) {
            filterContainer.addEventListener('click', (event) => {
                const btn = event.target.closest('.filter-btn');
                if (!btn) return;

                activeFilter = btn.dataset.filter || 'all';
                visibleCount = PAGE_SIZE;

                filterContainer.querySelectorAll('.filter-btn').forEach((b) => {
                    const isActive = b === btn;
                    b.classList.toggle('active', isActive);
                    b.setAttribute('aria-selected', String(isActive));
                });

                renderGallery();
            });
        }

        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', () => {
                visibleCount += PAGE_SIZE;
                renderGallery();
            });
        }

        /* ----- LIGHTBOX ----- */

        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.id = 'lightbox';
        lightbox.setAttribute('role', 'dialog');
        lightbox.setAttribute('aria-modal', 'true');
        lightbox.setAttribute('aria-label', 'Floral arrangement preview');

        lightbox.innerHTML = `
            <button class="lightbox-close" aria-label="Close preview" type="button">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div class="lightbox-shell">
                <div class="lightbox-stage">
                    <button class="lightbox-prev" aria-label="Previous arrangement" type="button">
                        <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
                    </button>
                    <img src="" alt="" id="lightboxImg">
                    <button class="lightbox-next" aria-label="Next arrangement" type="button">
                        <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
                    </button>
                </div>
                <div class="lightbox-bar">
                    <div class="lightbox-info">
                        <span class="lightbox-counter" id="lightboxCounter"></span>
                        <span id="lightboxCaption"></span>
                    </div>
                    <button type="button" class="lightbox-enquire" id="lightboxEnquire">
                        Order This Style
                        <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(lightbox);

        const lightboxImg = document.getElementById('lightboxImg');
        const lightboxCounter = document.getElementById('lightboxCounter');
        const lightboxCaption = document.getElementById('lightboxCaption');
        const lightboxEnquire = document.getElementById('lightboxEnquire');
        const closeBtn = lightbox.querySelector('.lightbox-close');
        let lastTrigger = null;

        function preloadImage(idx) {
            const item = currentList[(idx + currentList.length) % currentList.length];
            if (!item) return;
            const preload = new Image();
            preload.src = `images/${item.id}.jpeg`;
        }

        function updateLightboxContent() {
            const item = currentList[lightboxIndex];
            if (!item || !lightboxImg) return;

            lightboxImg.src = `images/${item.id}.jpeg`;
            lightboxImg.alt = item.title;

            if (lightboxCounter) {
                lightboxCounter.textContent = `${lightboxIndex + 1} / ${currentList.length}`;
            }

            if (lightboxCaption) {
                lightboxCaption.textContent = `${item.title} (#${item.id})`;
            }

            preloadImage(lightboxIndex + 1);
            preloadImage(lightboxIndex - 1);
        }

        function openLightbox(index, triggerEl) {
            lastTrigger = triggerEl || null;
            lightboxIndex = (index + currentList.length) % currentList.length;
            updateLightboxContent();
            lightbox.classList.add('is-open');
            document.body.classList.add('lightbox-open');
            if (closeBtn) closeBtn.focus();
        }

        function closeLightbox() {
            lightbox.classList.remove('is-open');
            document.body.classList.remove('lightbox-open');
            if (lastTrigger) {
                lastTrigger.focus();
                lastTrigger = null;
            }
        }

        function stepLightbox(delta) {
            lightboxIndex = (lightboxIndex + delta + currentList.length) % currentList.length;
            updateLightboxContent();
        }

        grid.addEventListener('click', (event) => {
            const thumb = event.target.closest('.gallery-thumb');
            if (!thumb) return;
            const idx = Number(thumb.dataset.listIndex);
            if (!Number.isNaN(idx)) {
                openLightbox(idx, thumb);
            }
        });

        closeBtn.addEventListener('click', closeLightbox);
        lightbox.querySelector('.lightbox-prev').addEventListener('click', () => stepLightbox(-1));
        lightbox.querySelector('.lightbox-next').addEventListener('click', () => stepLightbox(1));

        lightbox.addEventListener('click', (event) => {
            if (event.target === lightbox) {
                closeLightbox();
            }
        });

        if (lightboxEnquire) {
            lightboxEnquire.addEventListener('click', () => {
                const item = currentList[lightboxIndex];
                closeLightbox();

                if (item) {
                    setSelectedStyle(`Arrangement #${item.id} — ${item.title}`);
                }

                const contactSection = document.getElementById('contact');
                scrollToTarget(contactSection);
            });
        }

        window.addEventListener('keydown', (event) => {
            if (!lightbox.classList.contains('is-open')) return;
            if (event.key === 'Escape') closeLightbox();
            if (event.key === 'ArrowLeft') stepLightbox(-1);
            if (event.key === 'ArrowRight') stepLightbox(1);
        });

        // Touch swipe support inside lightbox
        let touchStartX = 0;
        lightbox.addEventListener(
            'touchstart',
            (event) => {
                if (event.touches.length === 1) {
                    touchStartX = event.touches[0].clientX;
                }
            },
            { passive: true }
        );

        lightbox.addEventListener(
            'touchend',
            (event) => {
                if (event.changedTouches.length !== 1) return;
                const deltaX = event.changedTouches[0].clientX - touchStartX;
                if (Math.abs(deltaX) > 48) {
                    stepLightbox(deltaX < 0 ? 1 : -1);
                }
            },
            { passive: true }
        );

        renderGallery();
    }


    /* =====================================================
       COPYRIGHT YEAR
    ====================================================== */

    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

});
