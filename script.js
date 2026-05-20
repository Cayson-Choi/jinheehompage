// GSAP Plugins 등록
gsap.registerPlugin(ScrollTrigger);

// Custom Cursor (데스크탑에서만 동작)
if (window.innerWidth > 768) {
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');

    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1 });
        gsap.to(follower, { x: e.clientX, y: e.clientY, duration: 0.3 });
    });

    // 호버 효과 (링크 및 이미지)
    const links = document.querySelectorAll('a, .img-wrapper');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            gsap.to(cursor, { scale: 0, duration: 0.2 });
            gsap.to(follower, { scale: 1.5, backgroundColor: 'rgba(255, 255, 255, 0.2)', borderColor: 'transparent', duration: 0.2 });
        });
        link.addEventListener('mouseleave', () => {
            gsap.to(cursor, { scale: 1, duration: 0.2 });
            gsap.to(follower, { scale: 1, backgroundColor: 'transparent', borderColor: 'rgba(191, 161, 129, 0.5)', duration: 0.2 });
        });
    });
}

// Navbar 스크롤 시 스타일 변경
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 초기 로딩 애니메이션 (Hero Section)
const tl = gsap.timeline();

tl.to('.hero-subtitle', { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.3 })
  .to('.hero-title', { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }, '-=0.6')
  .to('.hero-line', { width: '80px', duration: 0.8, ease: 'power2.inOut' }, '-=0.4')
  .to('.hero-desc', { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }, '-=0.4')
  .to('.scroll-indicator', { opacity: 1, duration: 1 }, '-=0.2');

// Hero 이미지 패럴랙스 (스크롤 내릴 때 배경이 다른 속도로 움직임)
gsap.to('.hero-bg', {
    yPercent: 30,
    ease: "none",
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});

// 내 소개(About) 텍스트 페이드인 애니메이션
gsap.to('.about-main-text .word', {
    y: 0,
    opacity: 1,
    duration: 1,
    stagger: 0.15,
    ease: 'power3.out',
    scrollTrigger: {
        trigger: '.about',
        start: "top 70%",
    }
});

gsap.to('.about-sub-text', {
    y: 0,
    opacity: 1,
    duration: 1,
    delay: 0.6,
    ease: 'power3.out',
    scrollTrigger: {
        trigger: '.about',
        start: "top 70%",
    }
});

// 갤러리 이미지 등장 애니메이션
const galleryItems = document.querySelectorAll('.img-wrapper');
galleryItems.forEach((item, index) => {
    gsap.to(item, {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: index % 2 === 0 ? 0 : 0.2, // 지그재그 딜레이
        ease: 'power3.out',
        scrollTrigger: {
            trigger: item,
            start: "top 85%",
        }
    });
});

// 부드러운 스크롤 이동 (네비게이션 메뉴 클릭 시)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop,
                behavior: 'smooth'
            });
        }
    });
});
