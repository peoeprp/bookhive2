document.addEventListener("DOMContentLoaded", () => {
  const dots = document.querySelectorAll(".scroll-dots .dot");
  const sections = Array.from(dots).map(dot => {
    const id = dot.getAttribute("data-target");
    return document.getElementById(id);
  });

  function activateDot() {
    let scrollPosition = window.scrollY + window.innerHeight / 2;

    sections.forEach((section, index) => {
      const rect = section.getBoundingClientRect();
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;

      if (scrollPosition >= top && scrollPosition < bottom) {
        dots.forEach(dot => dot.classList.remove("active"));
        dots[index].classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", activateDot);
  activateDot();

  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      const targetId = dot.getAttribute("data-target");
      const target = document.getElementById(targetId);
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 50,
          behavior: "smooth"
        });
      }
    });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const burger = document.getElementById("burgerMenu");
  const nav = document.getElementById("nav");

  if (burger && nav) {
    burger.addEventListener("click", () => {
      nav.classList.toggle("show");
      burger.classList.toggle("active");
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const circles = document.querySelectorAll('#loaderCircles .circle');
  const logo = document.getElementById('loaderLogo');
  const loaderCircles = document.getElementById('loaderCircles');
  let current = 0;
  let interval;

  // Поочерёдная анимация кружков
  function startCircleLoop() {
    interval = setInterval(() => {
      circles.forEach((circle, i) => {
        circle.classList.toggle('hidden', i !== current);
      });
      current = (current + 1) % circles.length;
    }, 200); // плавная смена 
  }

  startCircleLoop();

  setTimeout(() => {
    clearInterval(interval);
    loaderCircles.classList.add('hidden');
    logo.classList.remove('hidden');
  }, 4500);

  // загрузка сайта
setTimeout(() => {
  document.body.classList.add('loaded');


  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    const elements = [
      heroSection.querySelector('.hero-title'),
      heroSection.querySelector('.hero-box'),
      heroSection.querySelector('.cta-group'),
      heroSection.querySelector('.hero-right')
    ];

    elements.forEach(el => {
      if (el) el.classList.add('hero-animate'); 
    });

 
    elements.forEach((el, index) => {
      if (el) {
        setTimeout(() => {
          el.classList.add('visible');
        }, 500 + index * 300);
      }
    });
  }

}, 2300);

});
document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(".animate-on-scroll");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); 
      }
    });
  }, {
    threshold: 0.1
  });

  animatedElements.forEach(el => observer.observe(el));
});

const highlightBox = document.querySelector('.highlight-box');
if (highlightBox) {
  const highlightItems = highlightBox.querySelectorAll('.highlight-item');
  highlightItems.forEach((item, index) => {
    item.style.opacity = 0;
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
  });

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        highlightItems.forEach((item, index) => {
          setTimeout(() => {
            item.style.opacity = 1;
            item.style.transform = 'translateY(0)';
          }, index * 300);
        });
        obs.disconnect();
      }
    });
  }, { threshold: 0.3 });

  observer.observe(highlightBox);
}
document.addEventListener("DOMContentLoaded", () => {
  // Прелоадер
  setTimeout(() => {
    document.body.classList.add('loaded');

    // Анимация .hero поочерёдно
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
      const elements = [
        heroSection.querySelector('.hero-title'),
        heroSection.querySelector('.hero-box'),
        heroSection.querySelector('.cta-group'),
        heroSection.querySelector('.hero-right')
      ];

      //  стартовое состояние
      elements.forEach(el => {
        if (el) {
          el.classList.add('hero-animate');
          el.style.transition = 'none'; 
        }
      });

      elements.forEach((el, index) => {
        if (el) {
          setTimeout(() => {
            el.style.transition = ''; 
            el.classList.add('visible');
          }, 500 + index * 300);
        }
      });
    }

  }, 2300); // конец прелоадера

  // Анимация  при скролле
  const highlightBox = document.querySelector('.highlight-box');
  if (highlightBox) {
    const highlightItems = highlightBox.querySelectorAll('.highlight-item');
    highlightItems.forEach((item) => {
      item.style.opacity = 0;
      item.style.transform = 'translateY(20px)';
      item.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
    });

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          highlightItems.forEach((item, index) => {
            setTimeout(() => {
              item.style.opacity = 1;
              item.style.transform = 'translateY(0)';
            }, index * 300);
          });
          obs.disconnect();
        }
      });
    }, { threshold: 0.3 });

    observer.observe(highlightBox);
  }

  // Бургер-меню
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", () => {
      nav.classList.toggle("show");
    });
  }

  const dots = document.querySelectorAll(".scroll-dots .dot");
  const sectionIds = Array.from(dots).map(dot => dot.getAttribute("data-target"));
  const sections = sectionIds.map(id => document.getElementById(id));

  function updateDots() {
    let index = sections.findIndex((section, i) => {
      return window.scrollY + window.innerHeight / 2 < section.offsetTop + section.offsetHeight;
    });
    if (index === -1) index = sections.length - 1;

    dots.forEach(dot => dot.classList.remove("active"));
    if (dots[index]) dots[index].classList.add("active");
  }

  window.addEventListener("scroll", updateDots);
  window.addEventListener("load", updateDots);
  updateDots();

  // Плавный скролл при клике на точки
  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      const targetId = dot.getAttribute("data-target");
      const target = document.getElementById(targetId);
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 40,
          behavior: "smooth"
        });
      }
    });
  });
});
