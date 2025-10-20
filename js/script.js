// 等待页面加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 自定义光标
    const cursor = document.querySelector('.cursor');
    
    if (cursor) {
        document.addEventListener('mousemove', function(e) {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });
        
        document.addEventListener('mousedown', function() {
            cursor.style.transform = 'translate(-50%, -50%) scale(0.7)';
        });
        
        document.addEventListener('mouseup', function() {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        });
        
        // 当鼠标移出窗口时隐藏光标
        document.addEventListener('mouseout', function() {
            cursor.style.opacity = '0';
        });
        
        document.addEventListener('mouseover', function() {
            cursor.style.opacity = '0.7';
        });
        
        // 鼠标悬停在链接和按钮上时扩大光标
        const hoverableElements = document.querySelectorAll('a, button, .btn, .card, .stat-card, .demo-item, .installation-tab, .demo-tab, .lang-switcher-btn');
        
        hoverableElements.forEach(element => {
            element.addEventListener('mouseover', function() {
                cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
                cursor.style.mixBlendMode = 'normal';
                cursor.style.backgroundColor = 'rgba(99, 102, 241, 0.3)';
            });
            
            element.addEventListener('mouseout', function() {
                cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                cursor.style.mixBlendMode = 'difference';
                cursor.style.backgroundColor = 'var(--primary-color)';
            });
        });
    }
    
    // 导航栏滚动效果
    const nav = document.querySelector('nav');
    
    if (nav) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });
    }
    
    // 移动端菜单切换
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }
    
    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            try {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // 关闭移动端菜单
                    if (navLinks && menuToggle) {
                        navLinks.classList.remove('active');
                        menuToggle.classList.remove('active');
                    }
                }
            } catch (error) {
                console.error("Error finding element for smooth scroll:", targetId, error);
            }
        });
    });
    
    // 演示标签切换
    const demoTabs = document.querySelectorAll('.demo-tab');
    const demoPanels = document.querySelectorAll('.demo-panel');
    
    if (demoTabs.length > 0 && demoPanels.length > 0) {
        demoTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                demoTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                const tabName = this.getAttribute('data-tab');
                demoPanels.forEach(panel => {
                    if (panel.id === tabName + '-panel') {
                        panel.classList.add('active');
                    } else {
                        panel.classList.remove('active');
                    }
                });
            });
        });
    }
    
    // 安装标签切换
    const installationTabs = document.querySelectorAll('.installation-tab');
    const installationPanels = document.querySelectorAll('.installation-panel');
    
    if (installationTabs.length > 0 && installationPanels.length > 0) {
        installationTabs.forEach((tab) => {
            tab.addEventListener('click', function() {
                installationTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                const tabName = this.getAttribute('data-tab');
                installationPanels.forEach(panel => {
                    if (panel.id === tabName + '-panel') {
                        panel.classList.add('active');
                    } else {
                        panel.classList.remove('active');
                    }
                });
                // Scroll to iframe if Online Demo tab is clicked
                if (tabName === 'online') {
                    const anchor = document.getElementById('online-run-iframe-anchor');
                    if (anchor) {
                        anchor.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                }
            });
        });
    }
    
    // 添加交错淡入动画
    const animElements = document.querySelectorAll('.hero-badge, .hero-title, .hero-copy, .hero-cta, .stat-card, .card, .showcase-item, .longform-card, .faq-item, .cta-grid .card');
    
    if (typeof IntersectionObserver !== 'undefined') {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    requestAnimationFrame(() => {
                        entry.target.style.transitionDelay = `${index * 50}ms`;
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        animElements.forEach((element) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
            observer.observe(element);
        });
    } else {
        animElements.forEach(element => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        });
    }

    // Footer year stamp
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
    
    // Iframe loader countdown logic
    const countdownEl = document.getElementById('countdown');
    const loader = document.getElementById('iframe-loader');
    const iframe = document.getElementById('main-iframe');
    
    if (countdownEl && loader && iframe) {
        let countdown = 3; // Initial countdown time
        countdownEl.textContent = countdown; // Set initial display
        
        const interval = setInterval(function() {
            countdown--;
            countdownEl.textContent = countdown;
            if (countdown <= 0) {
                clearInterval(interval);
                loader.style.display = 'none';
                iframe.style.visibility = 'visible';
                // Optional: Add a fade-in effect for the iframe
                iframe.style.transition = 'opacity 0.5s ease-in';
                iframe.style.opacity = '1';
            } else {
                iframe.style.opacity = '0'; // Ensure iframe is hidden during countdown
            }
        }, 1000);
    } else {
        // If countdown elements aren't found, ensure loader is hidden and iframe visible
        if(loader) loader.style.display = 'none';
        if(iframe) iframe.style.visibility = 'visible';
    }
    
    // Language switcher dropdown
    const langSwitchers = document.querySelectorAll('.lang-switcher');

    langSwitchers.forEach((langSwitcher) => {
        const langSwitcherBtn = langSwitcher.querySelector('.lang-switcher-btn');
        const langDropdown = langSwitcher.querySelector('.lang-dropdown');

        if (!(langSwitcherBtn && langDropdown)) {
            return;
        }

        const setDropdownState = (isOpen) => {
            langDropdown.classList.toggle('active', isOpen);
            langSwitcher.classList.toggle('open', isOpen);
            langSwitcherBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        };

        const closeDropdown = () => setDropdownState(false);

        langSwitcherBtn.addEventListener('click', (event) => {
            event.stopPropagation(); // Prevent click from immediately closing dropdown
            const shouldOpen = !langDropdown.classList.contains('active');
            setDropdownState(shouldOpen);
            if (shouldOpen && event.detail === 0) {
                const firstOption = langDropdown.querySelector('.lang-option');
                if (firstOption) {
                    firstOption.focus();
                }
            }
        });
        
        langSwitcherBtn.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                closeDropdown();
            }
            if (event.key === 'ArrowDown') {
                if (!langDropdown.classList.contains('active')) {
                    setDropdownState(true);
                }
                const firstOption = langDropdown.querySelector('.lang-option');
                if (firstOption) {
                    firstOption.focus();
                    event.preventDefault();
                }
            }
        });

        langDropdown.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                closeDropdown();
                langSwitcherBtn.focus();
            }
        });

        langSwitcher.addEventListener('focusout', (event) => {
            const nextFocusTarget = event.relatedTarget;
            if (!langSwitcher.contains(nextFocusTarget)) {
                closeDropdown();
            }
        });
        
        // Close dropdown if clicked outside
        document.addEventListener('click', (event) => {
            if (!langSwitcher.contains(event.target)) {
                closeDropdown();
            }
        });
    });

    // Update footer year when placeholder exists
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});
