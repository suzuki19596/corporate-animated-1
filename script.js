// ========================================
// ローディング画面
// ========================================
window.addEventListener('load', () => {
    const loader = document.querySelector('.loader-wrapper');

    // 最小ローディング時間を設定（UX向上のため）
    setTimeout(() => {
        loader.classList.add('hidden');

        // ローダー要素を完全に削除
        setTimeout(() => {
            loader.remove();
        }, 500);
    }, 800);
});

// ========================================
// Intersection Observer設定
// ========================================
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -80px 0px'
};

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // 一度表示されたら監視を解除（パフォーマンス向上）
            fadeObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// ========================================
// DOM読み込み完了後の処理
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // スクロールフェードアニメーション
    initScrollAnimations();

    // カウントアップアニメーション
    initCounterAnimations();

    // スムーススクロール
    initSmoothScroll();

    // ヘッダースクロール処理
    initHeaderScroll();

    // フォーム処理
    initFormHandling();

    // パララックス効果
    initParallaxEffect();

    // マウスカーソル追従効果
    initCursorEffect();

    // サービスカード3D効果
    initCard3DEffect();
});

// ========================================
// スクロールアニメーション
// ========================================
function initScrollAnimations() {
    const scrollFadeElements = document.querySelectorAll('.scroll-fade');
    scrollFadeElements.forEach(el => fadeObserver.observe(el));
}

// ========================================
// カウントアップアニメーション
// ========================================
function initCounterAnimations() {
    const achievementNumbers = document.querySelectorAll('.achievement-number');
    let hasAnimated = false;

    const achievementObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;

                achievementNumbers.forEach(number => {
                    const target = parseInt(number.getAttribute('data-target'));
                    const duration = 2000;
                    const fps = 60;
                    const totalFrames = duration / (1000 / fps);
                    const increment = target / totalFrames;
                    let current = 0;
                    let frame = 0;

                    const updateNumber = () => {
                        frame++;
                        current = Math.min(current + increment, target);

                        // イージング関数（easeOutExpo）
                        const progress = frame / totalFrames;
                        const easedProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
                        const displayValue = Math.floor(target * easedProgress);

                        number.textContent = displayValue;

                        if (frame < totalFrames) {
                            requestAnimationFrame(updateNumber);
                        } else {
                            number.textContent = target;
                        }
                    };

                    requestAnimationFrame(updateNumber);
                });
            }
        });
    }, observerOptions);

    const achievementsSection = document.querySelector('.achievements');
    if (achievementsSection) {
        achievementObserver.observe(achievementsSection);
    }
}

// ========================================
// スムーススクロール
// ========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // href が "#" のみの場合は処理をスキップ
            if (href === '#') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// ヘッダースクロール処理
// ========================================
function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScroll = 0;
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const currentScroll = window.pageYOffset;

                if (currentScroll > 100) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }

                lastScroll = currentScroll;
                ticking = false;
            });

            ticking = true;
        }
    });
}

// ========================================
// フォーム処理
// ========================================
function initFormHandling() {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // フォーム送信アニメーション
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            submitBtn.innerHTML = '送信中...';
            submitBtn.disabled = true;

            // シミュレート：実際のAPI呼び出しに置き換えてください
            setTimeout(() => {
                submitBtn.innerHTML = '✓ 送信完了';

                setTimeout(() => {
                    alert('お問い合わせありがとうございます。担当者より折り返しご連絡いたします。');
                    contactForm.reset();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 1000);
            }, 1500);
        });
    }
}

// ========================================
// パララックス効果
// ========================================
function initParallaxEffect() {
    const heroShapes = document.querySelectorAll('.hero-bg-shapes .shape');
    const gradientOrbs = document.querySelectorAll('.gradient-orb');
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;

                // ヒーローセクションの図形
                heroShapes.forEach((shape, index) => {
                    const speed = 0.15 + (index * 0.05);
                    const yPos = -(scrolled * speed);
                    shape.style.transform = `translate3d(0, ${yPos}px, 0)`;
                });

                // 実績セクションのグラデーション
                const achievementsSection = document.querySelector('.achievements');
                if (achievementsSection) {
                    const rect = achievementsSection.getBoundingClientRect();

                    if (rect.top < window.innerHeight && rect.bottom > 0) {
                        gradientOrbs.forEach((orb, index) => {
                            const speed = 0.08 + (index * 0.03);
                            const yPos = (scrolled - achievementsSection.offsetTop) * speed;
                            orb.style.transform = `translate3d(0, ${yPos}px, 0)`;
                        });
                    }
                }

                ticking = false;
            });

            ticking = true;
        }
    });
}

// ========================================
// カーソル追従効果（サービスカード）
// ========================================
function initCursorEffect() {
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const percentX = (x - centerX) / centerX;
            const percentY = (y - centerY) / centerY;

            const rotateX = percentY * -5;
            const rotateY = percentX * 5;

            card.style.transform = `
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-15px)
                scale(1.02)
            `;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

// ========================================
// サービスカード3D効果
// ========================================
function initCard3DEffect() {
    const achievementItems = document.querySelectorAll('.achievement-item');

    achievementItems.forEach(item => {
        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const percentX = (x - centerX) / centerX;
            const percentY = (y - centerY) / centerY;

            const rotateX = percentY * -8;
            const rotateY = percentX * 8;

            item.style.transform = `
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-10px)
                scale(1.05)
            `;
        });

        item.addEventListener('mouseleave', () => {
            item.style.transform = '';
        });
    });
}

// ========================================
// 画像遅延読み込み（Lazy Loading）
// ========================================
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// 遅延読み込み初期化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLazyLoading);
} else {
    initLazyLoading();
}

// ========================================
// パフォーマンス最適化：スクロールスロットリング
// ========================================
function throttle(func, wait) {
    let timeout;
    let lastRan;

    return function executedFunction(...args) {
        if (!lastRan) {
            func.apply(this, args);
            lastRan = Date.now();
        } else {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                if (Date.now() - lastRan >= wait) {
                    func.apply(this, args);
                    lastRan = Date.now();
                }
            }, wait - (Date.now() - lastRan));
        }
    };
}

// ========================================
// ページ表示パフォーマンス測定（開発用）
// ========================================
if ('PerformanceObserver' in window) {
    const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
            if (entry.entryType === 'paint') {
                console.log(`${entry.name}: ${entry.startTime}ms`);
            }
        }
    });

    observer.observe({ entryTypes: ['paint'] });
}
