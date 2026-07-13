/* ========================================
   主交互逻辑 — Parker 风格
   导航 · 滚动动画 · iMessage · Credits · 计数器
   ======================================== */

(function () {
    'use strict';

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    // ====== 导航 ======
    function initNavigation() {
        const nav = document.getElementById('nav');
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('section[id]');

        // 滚动效果
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        }, { passive: true });

        // 当前 section 高亮
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    navLinks.forEach(link => {
                        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
                    });
                }
            });
        }, { rootMargin: '-40% 0px -40% 0px', threshold: 0 });

        sections.forEach(s => { if (s.id) observer.observe(s); });

        // 平滑滚动
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href === '#') return;
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const offset = 60;
                    const top = target.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({ top, behavior: 'smooth' });
                }
            });
        });

        // 移动端菜单
        const toggle = document.getElementById('nav-toggle');
        const navLinksContainer = document.querySelector('.nav-links');
        if (toggle && navLinksContainer) {
            toggle.addEventListener('click', () => {
                navLinksContainer.classList.toggle('mobile-open');
                toggle.classList.toggle('active');
            });
        }
    }

    // ====== 滚动入场动画 ======
    function initScrollAnimations() {
        // 时间线卡片
        document.querySelectorAll('.timeline-card').forEach((card, i) => {
            const obs = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => card.classList.add('visible'), i * 80);
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
            obs.observe(card);
        });

        // 项目区块
        document.querySelectorAll('.project-block').forEach((block) => {
            block.style.opacity = '0';
            block.style.transform = 'translateY(40px)';
            block.style.transition = 'opacity 0.8s, transform 0.8s';
            const obs = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        block.style.opacity = '1';
                        block.style.transform = 'translateY(0)';
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });
            obs.observe(block);
        });

        // 通用 fade-in
        document.querySelectorAll('.step-headline, .step-desc, .diff-headline, .diff-desc, .bg-headline, .bg-desc, .testimonials-headline, .testimonials-desc, .final-cta-headline, .final-cta-desc, .problem-headline, .problem-headline-2, .problem-desc, .problem-desc-2, .evolution-tracks, .evo-track').forEach((el) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.8s cubic-bezier(0.4,0,0.2,1), transform 0.8s cubic-bezier(0.4,0,0.2,1)';
            const obs = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.15 });
            obs.observe(el);
        });
    }

    // ====== iMessage 对话动画 ======
    function initImessageAnimations() {
        document.querySelectorAll('.imessage-chat').forEach(chat => {
            const bubbles = chat.querySelectorAll('.imessage-bubble');
            const obs = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        bubbles.forEach((bubble, i) => {
                            setTimeout(() => bubble.classList.add('visible'), i * 350);
                        });
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });
            obs.observe(chat);
        });
    }

    // ====== Credits 动画 ======
    function initCreditsAnimation() {
        document.querySelectorAll('.credits-category').forEach((cat) => {
            const obs = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.2 });
            obs.observe(cat);
        });
    }

    // ====== 计数器动画 ======
    function initCounterAnimation() {
        document.querySelectorAll('.outro-counter-num').forEach(counter => {
            const target = parseInt(counter.dataset.target);
            const obs = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const duration = 1500;
                        const startTime = performance.now();
                        function update(now) {
                            const elapsed = now - startTime;
                            const progress = Math.min(elapsed / duration, 1);
                            const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
                            counter.textContent = Math.floor(eased * target);
                            if (progress < 1) requestAnimationFrame(update);
                            else counter.textContent = target;
                        }
                        requestAnimationFrame(update);
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            obs.observe(counter);
        });
    }

    // ====== 知识温度仪表盘动画 ======
    function initTempGaugeAnimation() {
        document.querySelectorAll('.temp-gauge').forEach(gauge => {
            const fill = gauge.querySelector('.temp-gauge-fill');
            const obs = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const h = fill.style.height;
                        fill.style.height = '0%';
                        setTimeout(() => { fill.style.height = h; }, 100);
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });
            obs.observe(gauge);
        });
    }

    // ====== 方法论节点动画 ======
    function initMethodChainAnimation() {
        document.querySelectorAll('.method-node').forEach((node, i) => {
            node.style.opacity = '0';
            node.style.transform = 'translateY(20px)';
            const obs = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            node.style.transition = 'opacity 0.5s, transform 0.5s';
                            node.style.opacity = '1';
                            node.style.transform = 'translateY(0)';
                        }, i * 150);
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });
            obs.observe(node);
        });
    }

    // ====== Vibe Coding 散点动画 ======
    function initVibeCodingAnimation() {
        document.querySelectorAll('.vc-item').forEach((item, i) => {
            item.style.opacity = '0';
            item.style.transform = 'translate(-50%, -50%) scale(0.5)';
            const obs = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            item.style.transition = 'opacity 0.5s, transform 0.5s';
                            item.style.opacity = '1';
                            item.style.transform = 'translate(-50%, -50%) scale(1)';
                        }, i * 120);
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.2 });
            obs.observe(item);
        });
    }

    // ====== 世界观推导链动画 ======
    function initWorldviewAnimation() {
        document.querySelectorAll('.wv-layer').forEach((layer, i) => {
            layer.style.opacity = '0';
            layer.style.transform = 'translateX(-30px)';
            const obs = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            layer.style.transition = 'opacity 0.6s, transform 0.6s';
                            layer.style.opacity = '1';
                            layer.style.transform = 'translateX(0)';
                        }, i * 250);
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.2 });
            obs.observe(layer);
        });
    }

    // ====== Diff features 动画 ======
    function initDiffFeaturesAnimation() {
        document.querySelectorAll('.diff-feature').forEach((feature, i) => {
            feature.style.opacity = '0';
            feature.style.transform = 'scale(0.8)';
            const obs = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            feature.style.transition = 'opacity 0.4s, transform 0.4s';
                            feature.style.opacity = '1';
                            feature.style.transform = 'scale(1)';
                        }, i * 80);
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });
            obs.observe(feature);
        });
    }

    // ====== Hero 入场 ======
    function initHeroAnimation() {
        const headline = document.querySelector('.hero-headline');
        const scroll = document.querySelector('.hero-scroll');
        if (headline) {
            headline.style.opacity = '0';
            headline.style.transform = 'translateY(40px)';
            setTimeout(() => {
                headline.style.transition = 'opacity 1s, transform 1s';
                headline.style.opacity = '1';
                headline.style.transform = 'translateY(0)';
            }, 200);
        }
        if (scroll) {
            scroll.style.opacity = '0';
            setTimeout(() => {
                scroll.style.transition = 'opacity 1s';
                scroll.style.opacity = '1';
            }, 1200);
        }
    }

    // ====== 自定义鼠标光标 ======
    function initCustomCursor() {
        // 检测是否为触摸设备
        if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

        var cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        cursor.innerHTML = '<div class="cursor-dot"></div><div class="cursor-ring"></div>';
        document.body.appendChild(cursor);

        document.body.classList.add('has-custom-cursor');

        var dot = cursor.querySelector('.cursor-dot');
        var ring = cursor.querySelector('.cursor-ring');

        var mouseX = 0, mouseY = 0;
        var ringX = 0, ringY = 0;

        document.addEventListener('mousemove', function (e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
            dot.style.transform = 'translate(' + mouseX + 'px, ' + mouseY + 'px)';

            // 检测当前是否在深色背景区域
            var el = document.elementFromPoint(mouseX, mouseY);
            if (el) {
                var inDark = false;
                var node = el;
                while (node && node !== document.documentElement) {
                    if (node.classList && (node.classList.contains('step-dark') || node.classList.contains('hero') || node.id === 'nav' && node.classList.contains('scrolled') === false)) {
                        inDark = true;
                        break;
                    }
                    // 检查 computed style 的背景色
                    if (node.tagName === 'SECTION' || node.tagName === 'FOOTER' || node.tagName === 'NAV') {
                        var bg = window.getComputedStyle(node).backgroundColor;
                        if (bg && (bg === 'rgb(10, 10, 15)' || bg === 'rgb(18, 18, 26)' || bg === 'rgb(26, 26, 37)')) {
                            inDark = true;
                            break;
                        }
                    }
                    node = node.parentNode;
                }
                cursor.classList.toggle('cursor-light', inDark);
            }
        });

        // 圆环延迟跟随
        function animateRing() {
            ringX += (mouseX - ringX) * 0.18;
            ringY += (mouseY - ringY) * 0.18;
            ring.style.transform = 'translate(' + ringX + 'px, ' + ringY + 'px)';
            requestAnimationFrame(animateRing);
        }
        animateRing();

        // 悬停可交互元素时放大圆环
        var hoverSelectors = 'a, button, .ripple-container, .vc-card, .water-egg, .scratch-reveal-overlay, input, textarea, [role="button"]';
        document.querySelectorAll(hoverSelectors).forEach(function (el) {
            el.addEventListener('mouseenter', function () {
                cursor.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', function () {
                cursor.classList.remove('cursor-hover');
            });
        });

        // 点击时缩小
        document.addEventListener('mousedown', function () {
            cursor.classList.add('cursor-down');
        });
        document.addEventListener('mouseup', function () {
            cursor.classList.remove('cursor-down');
        });

        // 离开窗口时隐藏
        document.addEventListener('mouseleave', function () {
            cursor.style.opacity = '0';
        });
        document.addEventListener('mouseenter', function () {
            cursor.style.opacity = '1';
        });
    }

    // ====== 玻璃波纹点击效果 ======
    function initRippleEffect() {
        // 选择所有可交互元素
        var selectors = [
            '.nav-link', '.nav-cta', '.contact-link',
            '.timeline-card .tl-body', '.project-card',
            '.knowledge-card', '.diff-feature', '.vc-item',
            '.wv-concept', '.wv-action', '.method-node',
            '.temp-gauge', '.kc-stat', '.kc-arch-layer',
            '.kc-flow-node', '.kc-yao-repo', '.kc-dim',
            '.testimonial-card', '.credits-items span',
            '.marquee-item', '.evo-track', '.vc-card',
            '.project-viewer-dot', '.project-viewer-arrow',
            '.water-egg-btn', '.water-egg',
            '.iso-legend-item'
        ];

        document.querySelectorAll(selectors.join(',')).forEach(function (el) {
            el.classList.add('ripple-container', 'glass-hover');
        });

        // 给所有 ripple-container 绑定点击波纹
        document.addEventListener('click', function (e) {
            var target = e.target.closest('.ripple-container');
            if (!target) return;

            var rect = target.getBoundingClientRect();
            var size = Math.max(rect.width, rect.height);
            var x = e.clientX - rect.left - size / 2;
            var y = e.clientY - rect.top - size / 2;

            var ripple = document.createElement('span');
            ripple.className = 'ripple-effect';
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';

            target.appendChild(ripple);

            setTimeout(function () {
                if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
            }, 700);
        });
    }

    // ====== 开水机彩蛋 ======
    function initWaterEgg() {
        var egg = document.getElementById('water-egg');
        var closeBtn = document.getElementById('water-egg-close');
        var fillBtn = document.getElementById('water-egg-fill');
        var drinkBtn = document.getElementById('water-egg-drink');
        var water = document.getElementById('water-egg-water');
        var drop = document.getElementById('water-drop');
        if (!egg || !fillBtn) return;

        var isExpanded = false;
        var fillLevel = 0;

        // 点击小图标展开
        egg.addEventListener('click', function (e) {
            if (e.target === closeBtn || closeBtn.contains(e.target)) return;
            if (e.target === fillBtn || fillBtn.contains(e.target)) return;
            if (drinkBtn && (e.target === drinkBtn || drinkBtn.contains(e.target))) return;
            if (!isExpanded) {
                egg.classList.add('expanded');
                isExpanded = true;
            }
        });

        // 关闭按钮
        if (closeBtn) {
            closeBtn.addEventListener('click', function (e) {
                e.stopPropagation();
                egg.classList.remove('expanded');
                isExpanded = false;
            });
        }

        // 接水按钮
        fillBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            if (fillBtn.classList.contains('filling')) return;

            fillBtn.classList.add('filling');
            egg.classList.add('filling');
            fillBtn.textContent = '接水中...';

            // 水滴动画
            if (drop) {
                drop.style.transition = 'none';
                drop.style.opacity = '0.8';
                drop.setAttribute('cy', '72');
                setTimeout(function () {
                    drop.style.transition = 'cy 0.5s linear, opacity 0.5s';
                    drop.setAttribute('cy', '92');
                    drop.style.opacity = '0';
                }, 50);
            }

            // 水位上升
            setTimeout(function () {
                fillLevel = Math.min(fillLevel + 25, 100);
                if (water) water.style.height = fillLevel + '%';
            }, 300);

            // 完成
            setTimeout(function () {
                fillBtn.classList.remove('filling');
                egg.classList.remove('filling');
                if (fillLevel >= 100) {
                    fillBtn.textContent = '已满';
                } else {
                    fillBtn.textContent = fillLevel >= 75 ? '快满了' : (fillLevel >= 50 ? '继续接' : '接 水');
                }
            }, 1000);
        });

        // 饮用按钮
        if (drinkBtn) {
            drinkBtn.addEventListener('click', function (e) {
                e.stopPropagation();
                if (fillLevel <= 0) {
                    drinkBtn.textContent = '杯子空了';
                    setTimeout(function () { drinkBtn.textContent = '饮 用'; }, 1500);
                    return;
                }
                drinkBtn.textContent = '喝完了';
                fillLevel = 0;
                if (water) water.style.height = '0%';
                fillBtn.textContent = '接 水';
                setTimeout(function () { drinkBtn.textContent = '饮 用'; }, 2000);
            });
        }
    }

    // ====== 项目滑动查看器 ======
    function initProjectViewer() {
        var track = document.getElementById('project-viewer-track');
        var nav = document.getElementById('project-viewer-nav');
        var prevBtn = document.getElementById('pv-prev');
        var nextBtn = document.getElementById('pv-next');
        if (!track || !nav) return;

        var slides = track.querySelectorAll('.project-slide');
        var dots = nav.querySelectorAll('.project-viewer-dot');
        var currentSlide = 0;
        var totalSlides = slides.length;

        function updateNav() {
            dots.forEach(function (dot, i) {
                dot.classList.toggle('active', i === currentSlide);
            });
            if (prevBtn) prevBtn.disabled = currentSlide === 0;
            if (nextBtn) nextBtn.disabled = currentSlide === totalSlides - 1;
        }

        function goToSlide(index) {
            currentSlide = Math.max(0, Math.min(index, totalSlides - 1));
            var slideWidth = slides[0].offsetWidth;
            track.scrollTo({ left: slideWidth * currentSlide, behavior: 'smooth' });
            updateNav();
        }

        // 点击圆点
        dots.forEach(function (dot) {
            dot.addEventListener('click', function () {
                var target = parseInt(dot.getAttribute('data-target'));
                goToSlide(target);
            });
        });

        // 前后按钮
        if (prevBtn) {
            prevBtn.addEventListener('click', function () { goToSlide(currentSlide - 1); });
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', function () { goToSlide(currentSlide + 1); });
        }

        // 滚动监听更新当前页
        var scrollTimer;
        track.addEventListener('scroll', function () {
            clearTimeout(scrollTimer);
            scrollTimer = setTimeout(function () {
                var slideWidth = slides[0].offsetWidth;
                var newSlide = Math.round(track.scrollLeft / slideWidth);
                if (newSlide !== currentSlide) {
                    currentSlide = newSlide;
                    updateNav();
                }
            }, 100);
        }, { passive: true });

        // 键盘左右切换
        document.addEventListener('keydown', function (e) {
            // 只在项目查看器可见时响应
            var rect = track.getBoundingClientRect();
            if (rect.top > window.innerHeight || rect.bottom < 0) return;

            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                goToSlide(currentSlide - 1);
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                goToSlide(currentSlide + 1);
            }
        });

        updateNav();
    }

    // ====== 撕开遮挡彩蛋 ======
    function initScratchReveal() {
        document.querySelectorAll('.scratch-reveal').forEach(function (container) {
            var canvas = container.querySelector('.scratch-reveal-overlay');
            if (!canvas) return;

            var ctx = canvas.getContext('2d');
            var isDrawing = false;
            var revealed = false;

            function setupCanvas() {
                var rect = container.getBoundingClientRect();
                canvas.width = rect.width;
                canvas.height = rect.height;

                // 填充遮挡层
                ctx.fillStyle = '#d4d4d8';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                // 添加纹理效果（像磨砂玻璃/刮刮乐）
                ctx.fillStyle = '#a1a1aa';
                for (var i = 0; i < canvas.width; i += 8) {
                    for (var j = 0; j < canvas.height; j += 8) {
                        if (Math.random() > 0.5) {
                            ctx.fillRect(i, j, 4, 4);
                        }
                    }
                }

                // 添加文字
                ctx.fillStyle = '#71717a';
                ctx.font = '600 12px JetBrains Mono, monospace';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('🔒 撕开查看', canvas.width / 2, canvas.height / 2);
            }

            // 延迟设置以等待布局完成
            setTimeout(setupCanvas, 200);

            function getPos(e) {
                var rect = canvas.getBoundingClientRect();
                if (e.touches && e.touches[0]) {
                    return {
                        x: e.touches[0].clientX - rect.left,
                        y: e.touches[0].clientY - rect.top
                    };
                }
                return {
                    x: e.clientX - rect.left,
                    y: e.clientY - rect.top
                };
            }

            function scratch(x, y) {
                ctx.globalCompositeOperation = 'destination-out';
                ctx.beginPath();
                ctx.arc(x, y, 20, 0, Math.PI * 2);
                ctx.fill();
            }

            function checkReveal() {
                if (revealed) return;
                var imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                var pixels = imageData.data;
                var transparent = 0;
                var total = pixels.length / 4;
                // 采样检查，每隔 10 个像素
                for (var i = 3; i < pixels.length; i += 40) {
                    if (pixels[i] < 128) transparent++;
                }
                var ratio = transparent / (total / 10);
                if (ratio > 0.35) {
                    revealed = true;
                    container.classList.add('revealed');
                    // 淡出 canvas
                    canvas.style.transition = 'opacity 0.5s';
                    canvas.style.opacity = '0';
                    setTimeout(function () {
                        canvas.style.display = 'none';
                    }, 500);
                }
            }

            function start(e) {
                e.preventDefault();
                isDrawing = true;
                var pos = getPos(e);
                scratch(pos.x, pos.y);
            }

            function move(e) {
                if (!isDrawing) return;
                e.preventDefault();
                var pos = getPos(e);
                scratch(pos.x, pos.y);
            }

            function end() {
                if (!isDrawing) return;
                isDrawing = false;
                checkReveal();
            }

            // 鼠标事件
            canvas.addEventListener('mousedown', start);
            canvas.addEventListener('mousemove', move);
            canvas.addEventListener('mouseup', end);
            canvas.addEventListener('mouseleave', end);

            // 触摸事件
            canvas.addEventListener('touchstart', start, { passive: false });
            canvas.addEventListener('touchmove', move, { passive: false });
            canvas.addEventListener('touchend', end);

            // 窗口大小变化时重新设置
            window.addEventListener('resize', function () {
                if (!revealed) {
                    setTimeout(setupCanvas, 100);
                }
            });
        });
    }

    // ====== 初始化 ======
    function init() {
        initNavigation();
        initHeroAnimation();
        initScrollAnimations();
        initImessageAnimations();
        initCreditsAnimation();
        initCounterAnimation();
        initTempGaugeAnimation();
        initMethodChainAnimation();
        initVibeCodingAnimation();
        initWorldviewAnimation();
        initDiffFeaturesAnimation();
        initRippleEffect();
        initWaterEgg();
        initProjectViewer();
        initScratchReveal();
        initCustomCursor();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
