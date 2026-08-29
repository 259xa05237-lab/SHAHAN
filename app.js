/* ==========================================================================
   PREMIUM ROYAL INDIAN WEDDING INVITATION - INTERACTIVE JS
   Shashi Kanta & Hansika Reddy - August 31, 2026
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. HERO ENVELOPE REVEAL & MOBILE NAV --- */
    const invitationReveal = document.getElementById('invitationReveal');
    const openInvitationBtn = document.getElementById('openInvitationBtn');
    const mobileToggleBtn = document.getElementById('mobileToggleBtn');
    const navLinks = document.getElementById('navLinks');

    if (mobileToggleBtn && navLinks) {
        mobileToggleBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking link on mobile
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => navLinks.classList.remove('active'));
        });
    }

    if (openInvitationBtn && invitationReveal) {
        openInvitationBtn.addEventListener('click', () => {
            invitationReveal.classList.add('opened');
            
            // Auto start ambient music on user click interaction
            toggleWeddingMusic(true);

            // Smooth scroll to couple section
            setTimeout(() => {
                const coupleSec = document.getElementById('couple');
                if (coupleSec) {
                    coupleSec.scrollIntoView({ behavior: 'smooth' });
                }
            }, 600);
        });
    }

    /* --- 2. BACKGROUND MUSIC ENGINE (Web Audio API Synthesizer Fallback) --- */
    const musicToggleBtn = document.getElementById('musicToggleBtn');
    let isPlaying = false;
    let audioCtx = null;
    let osc1 = null, osc2 = null, gainNode = null;

    function initWeddingAudio() {
        if (!audioCtx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            audioCtx = new AudioContext();
        }
    }

    function startIndianAmbientDrone() {
        if (!audioCtx) initWeddingAudio();
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        // Create warm tanpura / shehnai drone harmonics
        osc1 = audioCtx.createOscillator();
        osc2 = audioCtx.createOscillator();
        gainNode = audioCtx.createGain();

        // Root note C#3 (138.59 Hz) and Fifth G#3 (207.65 Hz) for royal Indian vibe
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(138.59, audioCtx.currentTime);

        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(207.65, audioCtx.currentTime);

        // Soft volume envelope
        gainNode.gain.setValueAtTime(0.01, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 2);

        osc1.connect(gainNode);
        osc2.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc1.start();
        osc2.start();
    }

    function stopIndianAmbientDrone() {
        if (gainNode && audioCtx) {
            gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1);
            setTimeout(() => {
                if (osc1) osc1.stop();
                if (osc2) osc2.stop();
            }, 1000);
        }
    }

    function toggleWeddingMusic(forceState = null) {
        isPlaying = forceState !== null ? forceState : !isPlaying;

        if (isPlaying) {
            startIndianAmbientDrone();
            if (musicToggleBtn) {
                musicToggleBtn.classList.add('playing');
                musicToggleBtn.querySelector('.music-text').textContent = '🎵 Playing Wedding Song';
            }
        } else {
            stopIndianAmbientDrone();
            if (musicToggleBtn) {
                musicToggleBtn.classList.remove('playing');
                musicToggleBtn.querySelector('.music-text').textContent = '🎵 Our Wedding Music';
            }
        }
    }

    if (musicToggleBtn) {
        musicToggleBtn.addEventListener('click', () => toggleWeddingMusic());
    }

    /* --- 3. LIVE WEDDING COUNTDOWN TIMER --- */
    // Target Date: August 31, 2026 09:15:00 IST
    const weddingDate = new Date('August 31, 2026 09:15:00').getTime();

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    const countdownTimer = document.getElementById('countdownTimer');
    const celebrationMsg = document.getElementById('celebrationMessage');

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        if (distance < 0) {
            if (countdownTimer) countdownTimer.style.display = 'none';
            if (celebrationMsg) celebrationMsg.classList.remove('hidden');
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    setInterval(updateCountdown, 1000);
    updateCountdown();

    /* --- 4. FALLING ROSE PETALS & BOKEH CANVAS --- */
    const canvas = document.getElementById('petalCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        // Petals & Particles array
        const particles = [];
        const numParticles = 40;

        for (let i = 0; i < numParticles; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 10 + 6,
                speedY: Math.random() * 1.2 + 0.6,
                speedX: Math.sin(Math.random() * Math.PI) * 0.8,
                rotation: Math.random() * 360,
                rotSpeed: (Math.random() - 0.5) * 2,
                opacity: Math.random() * 0.7 + 0.3,
                type: Math.random() > 0.3 ? 'petal' : 'bokeh'
            });
        }

        function drawPetal(x, y, size, rotation, opacity) {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate((rotation * Math.PI) / 180);
            ctx.globalAlpha = opacity;
            ctx.fillStyle = '#C8102E'; // Deep Rose Red

            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.bezierCurveTo(size / 2, -size, size * 1.5, -size / 2, 0, size);
            ctx.bezierCurveTo(-size * 1.5, -size / 2, -size / 2, -size, 0, 0);
            ctx.fill();

            ctx.restore();
        }

        function drawBokeh(x, y, size, opacity) {
            ctx.save();
            ctx.globalAlpha = opacity * 0.6;
            ctx.fillStyle = '#D4AF37'; // Golden Bokeh
            ctx.beginPath();
            ctx.arc(x, y, size * 0.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        function animateCanvas() {
            ctx.clearRect(0, 0, width, height);

            particles.forEach(p => {
                p.y += p.speedY;
                p.x += Math.sin(p.y * 0.01) * p.speedX;
                p.rotation += p.rotSpeed;

                if (p.y > height + 20) {
                    p.y = -20;
                    p.x = Math.random() * width;
                }

                if (p.type === 'petal') {
                    drawPetal(p.x, p.y, p.size, p.rotation, p.opacity);
                } else {
                    drawBokeh(p.x, p.y, p.size, p.opacity);
                }
            });

            requestAnimationFrame(animateCanvas);
        }

        animateCanvas();
    }

    /* --- 5. GALLERY FILTER & LIGHTBOX --- */
    const tabBtns = document.querySelectorAll('.tab-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    let currentGalleryIndex = 0;
    const activeGalleryList = [];

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Lightbox triggers
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const title = item.querySelector('h4') ? item.querySelector('h4').textContent : '';
            
            if (img && lightboxModal && lightboxImg) {
                currentGalleryIndex = index;
                lightboxImg.src = img.src;
                lightboxCaption.textContent = title;
                lightboxModal.classList.add('active');
            }
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', () => lightboxModal.classList.remove('active'));
    }

    if (lightboxModal) {
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) lightboxModal.classList.remove('active');
        });
    }

    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', () => {
            currentGalleryIndex = (currentGalleryIndex - 1 + galleryItems.length) % galleryItems.length;
            const item = galleryItems[currentGalleryIndex];
            lightboxImg.src = item.querySelector('img').src;
            lightboxCaption.textContent = item.querySelector('h4').textContent;
        });
    }

    if (lightboxNext) {
        lightboxNext.addEventListener('click', () => {
            currentGalleryIndex = (currentGalleryIndex + 1) % galleryItems.length;
            const item = galleryItems[currentGalleryIndex];
            lightboxImg.src = item.querySelector('img').src;
            lightboxCaption.textContent = item.querySelector('h4').textContent;
        });
    }

    /* --- 6. RSVP FORM & CONFETTI CELEBRATION --- */
    const rsvpForm = document.getElementById('rsvpForm');
    const rsvpSuccess = document.getElementById('rsvpSuccess');

    if (rsvpForm) {
        rsvpForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const rsvpData = {
                name: document.getElementById('rsvpName').value,
                contact: document.getElementById('rsvpContact').value,
                guests: document.getElementById('rsvpGuests').value,
                attending: rsvpForm.querySelector('input[name="attending"]:checked').value,
                message: document.getElementById('rsvpMessage').value,
                timestamp: new Date().toISOString()
            };

            // Save RSVP to LocalStorage
            const existingRsvps = JSON.parse(localStorage.getItem('wedding_rsvps') || '[]');
            existingRsvps.push(rsvpData);
            localStorage.setItem('wedding_rsvps', JSON.stringify(existingRsvps));

            // Hide Form, Show Success
            rsvpForm.style.display = 'none';
            if (rsvpSuccess) rsvpSuccess.classList.remove('hidden');

            // Trigger Confetti Celebration
            triggerConfetti();
        });
    }

    function triggerConfetti() {
        const duration = 3 * 1000;
        const end = Date.now() + duration;

        (function frame() {
            // Simple confetti effect using canvas
            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());

        showToast("RSVP Submitted Successfully! ❤️");
    }

    /* --- 7. WEDDING WISHES BOARD --- */
    const wishForm = document.getElementById('wishForm');
    const wishesGrid = document.getElementById('wishesGrid');

    if (wishForm && wishesGrid) {
        wishForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('wishName').value;
            const wish = document.getElementById('wishText').value;

            if (name && wish) {
                const wishCard = document.createElement('div');
                wishCard.className = 'wish-card';
                wishCard.innerHTML = `
                    <div class="wish-quote"><i class="fas fa-quote-left"></i></div>
                    <p class="wish-content">${escapeHtml(wish)}</p>
                    <div class="wish-author">
                        <strong>— ${escapeHtml(name)}</strong>
                        <span>Just now</span>
                    </div>
                `;

                wishesGrid.prepend(wishCard);
                wishForm.reset();
                showToast("Blessing sent with love! ❤️");
            }
        });
    }

    function escapeHtml(str) {
        return str.replace(/[&<>"']/g, function(m) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
        });
    }

    /* --- 8. SAVE TO CALENDAR (.ICS FILE GENERATOR) --- */
    const calBtns = document.querySelectorAll('.btn-event-cal, #saveTheDateBtn');
    calBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const title = btn.getAttribute('data-title') || "Shashi Kanta & Hansika Reddy Wedding";
            const startDate = btn.getAttribute('data-date') || "20260831T091500";
            
            const icsData = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Shashi and Hansika Wedding//EN
BEGIN:VEVENT
UID:${Date.now()}@wedding.com
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTSTART:${startDate}
SUMMARY:${title}
DESCRIPTION:Join us to celebrate the wedding of Shashi Kanta & Hansika Reddy!
LOCATION:Royal Palace Grand Ballroom, Hyderabad
END:VEVENT
END:VCALENDAR`;

            const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
            const link = document.createElement('a');
            link.href = window.URL.createObjectURL(blob);
            link.setAttribute('download', 'Wedding_Save_The_Date.ics');
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            showToast("Calendar event saved! 📅");
        });
    });

    /* --- 9. SHARE & COPY LINK UTILITIES --- */
    const shareBtn = document.getElementById('shareInviteBtn');
    const copyLinkBtn = document.getElementById('copyInviteLinkBtn');
    const toastNotification = document.getElementById('toastNotification');
    const toastText = document.getElementById('toastText');

    function showToast(msg) {
        if (toastNotification && toastText) {
            toastText.textContent = msg;
            toastNotification.classList.remove('hidden');
            setTimeout(() => {
                toastNotification.classList.add('hidden');
            }, 3000);
        }
    }

    if (shareBtn) {
        shareBtn.addEventListener('click', () => {
            if (navigator.share) {
                navigator.share({
                    title: 'Shashi Kanta & Hansika Reddy Wedding Invitation',
                    text: 'You are cordially invited to celebrate the royal wedding of Shashi Kanta & Hansika Reddy on August 31, 2026.',
                    url: window.location.href
                }).catch(() => {});
            } else {
                navigator.clipboard.writeText(window.location.href);
                showToast("Invitation Link copied to clipboard!");
            }
        });
    }

    if (copyLinkBtn) {
        copyLinkBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(window.location.href);
            showToast("Invitation Link copied to clipboard!");
        });
    }

    /* --- 10. BACK TO TOP & QUICK RSVP --- */
    const backToTopBtn = document.getElementById('backToTopBtn');
    const quickRsvpBtn = document.getElementById('quickRsvpBtn');

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    if (quickRsvpBtn) {
        quickRsvpBtn.addEventListener('click', () => {
            const rsvpSec = document.getElementById('rsvp');
            if (rsvpSec) rsvpSec.scrollIntoView({ behavior: 'smooth' });
        });
    }

    /* --- 11. SCROLL REVEAL OBSERVER --- */
    const scrollElements = document.querySelectorAll('[data-scroll]');
    const elementInView = (el, dividend = 1.25) => {
        const elementTop = el.getBoundingClientRect().top;
        return (elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend);
    };

    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.15)) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    };

    // Initialize scroll animation state
    scrollElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });

    window.addEventListener('scroll', handleScrollAnimation);
    handleScrollAnimation();
});
