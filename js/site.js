(() => {
    const $ = selector => document.querySelector(selector);
    const root = document.documentElement;
    document.querySelectorAll('[data-current-year]').forEach(year => {
        year.textContent = new Date().getFullYear();
    });
    const header = $('#hd');
    const links = $('#lk');
    const burger = $('#burger');
    const menuClose = $('#menu-close');
    const backdrop = $('#menu-backdrop');
    const mobileMenu = matchMedia('(max-width:900px)');
    let menuOpen = false;

    function setMenuOpen(open, restoreFocus) {
        menuOpen = open && mobileMenu.matches;
        links.classList.toggle('open', menuOpen);
        links.inert = mobileMenu.matches && !menuOpen;
        backdrop.classList.toggle('open', menuOpen);
        burger.setAttribute('aria-expanded', String(menuOpen));
        burger.setAttribute('aria-label', menuOpen ? 'Close menu' : 'Open menu');
        if (menuOpen) root.classList.add('menu-open');
        else if (!mobileMenu.matches || matchMedia('(prefers-reduced-motion: reduce)').matches) {
            root.classList.remove('menu-open');
        }

        if (menuOpen && matchMedia('(prefers-reduced-motion: reduce)').matches) {
            requestAnimationFrame(() => {
                if (menuOpen) menuClose.focus({ preventScroll: true });
            });
        } else if (restoreFocus && mobileMenu.matches) {
            burger.focus({ preventScroll: true });
        }
    }

    links.addEventListener('transitionend', event => {
        if (event.target !== links || event.propertyName !== 'transform') return;
        if (menuOpen) menuClose.focus({ preventScroll: true });
        else root.classList.remove('menu-open');
    });
    burger.addEventListener('click', () => setMenuOpen(!menuOpen));
    menuClose.addEventListener('click', () => setMenuOpen(false, true));
    backdrop.addEventListener('click', () => setMenuOpen(false));
    document.addEventListener('click', event => {
        if (menuOpen && !links.contains(event.target) && !burger.contains(event.target)) setMenuOpen(false);
    });
    addEventListener('keydown', event => {
        if (event.key === 'Escape' && menuOpen) setMenuOpen(false, true);
    });
    mobileMenu.addEventListener('change', () => setMenuOpen(false));
    links.inert = mobileMenu.matches;

    document.querySelectorAll('#lk a').forEach(link => link.addEventListener('click', () => setMenuOpen(false)));
    const theme = $('#theme');
    if (theme) {
        theme.addEventListener('click', () => {
            const dark = getComputedStyle(root).colorScheme.includes('dark');
            root.dataset.theme = dark ? 'light' : 'dark';
            setMenuOpen(false, true);
        });
    }

    const progress = $('#bar');
    addEventListener('scroll', () => {
        if (menuOpen) setMenuOpen(false);
        if (header) header.classList.toggle('s', scrollY > 40);
        if (progress) {
            const range = root.scrollHeight - innerHeight;
            progress.style.width = (range > 0 ? scrollY / range * 100 : 0) + '%';
        }
    }, { passive: true });

    document.querySelectorAll('img[data-fallback]').forEach(image => {
        image.addEventListener('error', () => {
            const fallback = image.dataset.fallback;
            if (!fallback) return;
            delete image.dataset.fallback;
            image.src = fallback;
        });
    });

    const revealItems = document.querySelectorAll('.page-reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12 });
        revealItems.forEach((item, index) => {
            item.style.setProperty('--reveal-delay', (index % 3) * 0.1 + 's');
            observer.observe(item);
        });
    } else {
        revealItems.forEach(item => item.classList.add('is-visible'));
    }

    /* ---------- Service pages: header height for sticky on-page nav ---------- */
    if (header && $('.service-toc')) {
        const setHeaderHeight = () => root.style.setProperty('--header-h', header.offsetHeight + 'px');
        setHeaderHeight();
        addEventListener('resize', setHeaderHeight);
        addEventListener('load', setHeaderHeight);
    }

    /* ---------- Service pages: on-page nav scroll-spy ---------- */
    const tocLinks = [...document.querySelectorAll('.service-toc a[href^="#"]')];
    if (tocLinks.length && 'IntersectionObserver' in window) {
        const targets = tocLinks
            .map(link => document.getElementById(link.getAttribute('href').slice(1)))
            .filter(Boolean);
        const setActive = id => {
            tocLinks.forEach(link => {
                const on = link.getAttribute('href') === '#' + id;
                link.classList.toggle('active', on);
                if (on) {
                    link.setAttribute('aria-current', 'true');
                    const bar = link.parentElement;
                    if (bar.scrollWidth > bar.clientWidth) {
                        bar.scrollTo({ left: link.offsetLeft - bar.clientWidth / 2 + link.clientWidth / 2, behavior: 'smooth' });
                    }
                } else link.removeAttribute('aria-current');
            });
        };
        const spy = new IntersectionObserver(entries => {
            const visible = entries.filter(entry => entry.isIntersecting)
                .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
            if (visible.length) setActive(visible[0].target.id);
        }, { rootMargin: '-25% 0px -60% 0px' });
        targets.forEach(target => spy.observe(target));
    }

    /* ---------- Service pages: FAQ accordion (one open at a time, smooth) ---------- */
    const faqItems = document.querySelectorAll('.service-faq details');
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    faqItems.forEach(item => {
        const summary = item.querySelector('summary');
        const body = item.querySelector('.faq-body');
        if (!summary || !body) return;
        summary.addEventListener('click', event => {
            event.preventDefault();
            const opening = !item.open;
            if (opening) {
                faqItems.forEach(other => { if (other !== item && other.open) closeFaq(other); });
                item.open = true;
                if (!reduceMotion) {
                    body.style.height = '0px';
                    requestAnimationFrame(() => {
                        body.style.transition = 'height .25s ease';
                        body.style.height = body.scrollHeight + 'px';
                    });
                    body.addEventListener('transitionend', function done() {
                        body.style.height = body.style.transition = '';
                        body.removeEventListener('transitionend', done);
                    });
                }
            } else closeFaq(item);
        });
    });

    function closeFaq(item) {
        const body = item.querySelector('.faq-body');
        if (reduceMotion || !body) { item.open = false; return; }
        body.style.height = body.scrollHeight + 'px';
        requestAnimationFrame(() => {
            body.style.transition = 'height .22s ease';
            body.style.height = '0px';
        });
        body.addEventListener('transitionend', function done() {
            item.open = false;
            body.style.height = body.style.transition = '';
            body.removeEventListener('transitionend', done);
        });
    }

    const dot = $('#cd');
    const cursor = $('#cr');
    if (dot && cursor && matchMedia('(pointer:fine)').matches) {
        let x = 0, y = 0, rx = 0, ry = 0, lastTrail = 0;
        addEventListener('mousemove', event => {
            x = event.clientX;
            y = event.clientY;
            dot.style.opacity = cursor.style.opacity = 1;
            dot.style.transform = `translate(${x}px,${y}px)`;

            if (event.timeStamp - lastTrail > 70) {
                lastTrail = event.timeStamp;
                const trail = document.createElement('span');
                trail.className = 'tr';
                trail.textContent = '✚';
                trail.style.left = x + 'px';
                trail.style.top = y + 'px';
                document.body.appendChild(trail);
                setTimeout(() => trail.remove(), 900);
            }

            cursor.classList.toggle('h', event.target instanceof Element
                && event.target.closest('a,button,summary,.department-card,.fact-card,.contact-card,.service-visit-card'));
        });

        (function animateCursor() {
            rx += (x - rx) * .15;
            ry += (y - ry) * .15;
            cursor.style.transform = `translate(${rx}px,${ry}px)`;
            requestAnimationFrame(animateCursor);
        })();

        document.querySelectorAll('.btn.p').forEach(button => {
            button.addEventListener('mousemove', event => {
                const rect = button.getBoundingClientRect();
                button.style.transform = `translate(${(event.clientX - rect.left - rect.width / 2) * .25}px,${(event.clientY - rect.top - rect.height / 2) * .35}px)`;
            });
            button.addEventListener('mouseleave', () => button.style.transform = '');
        });
    }

    const appointmentForm = $('#f');
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', event => {
            event.preventDefault();
            const value = name => appointmentForm.elements.namedItem(name).value.trim();
            const message = [
                'Hello BN Kalsariya General Hospital, I would like to request an appointment.',
                `Name: ${value('patientName')}`,
                `Phone: ${value('phone')}`,
                `Department: ${value('department')}`,
                `Preferred date: ${value('preferredDate') || 'Not specified'}`,
                `Message: ${value('message') || 'None'}`
            ].join('\n');
            const whatsappUrl = `https://wa.me/919537846084?text=${encodeURIComponent(message)}`;
            const whatsappWindow = window.open(whatsappUrl, '_blank');
            if (whatsappWindow) {
                whatsappWindow.opener = null;
                $('#appointment-status').textContent =
                    'WhatsApp opened with your details. Review the message and tap Send to submit your request.';
            } else {
                window.location.assign(whatsappUrl);
            }
        });
    }

    if (window.lucide) lucide.createIcons();
})();
