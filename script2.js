
document.addEventListener("DOMContentLoaded", () => {
  // 🔹 Раскрытие отзывов по кнопке "..."
  const buttons = document.querySelectorAll('.expand-btn');
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const reviewText = button.previousElementSibling;
      reviewText.classList.toggle('expanded');
      button.textContent = reviewText.classList.contains('expanded') ? '×' : '...';
    });
  });

  // 🔹 Бургер-меню
  const burger = document.getElementById('burgerMenu');
  if (burger) {
    burger.addEventListener('click', () => {
      document.querySelector('.nav ul').classList.toggle('active');
    });
  }

  // 🔹 Анимация появления блоков .animate-on-scroll
  const animatedElements = document.querySelectorAll(".animate-on-scroll");
  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        scrollObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  animatedElements.forEach(el => scrollObserver.observe(el));

  // 🔹 Анимация карточек "Кто может стать пользователем"
  const whoCards = document.querySelectorAll(".who-card");
  const whoContents = Array.from(whoCards).map(card => card.innerHTML);

  const whoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        whoCards.forEach((card, index) => {
          card.style.setProperty('--delay', `${index * 0.2}s`);
          setTimeout(() => card.classList.add("visible"), index * 200);
        });
        whoObserver.unobserve(entry.target);

      }
    });
  }, { threshold: 0.2 });

  const whoGrid = document.querySelector(".who-grid");
  if (whoGrid) whoObserver.observe(whoGrid);

  function rotateWhoContent() {
    setInterval(() => {
      const first = whoContents.shift();
      whoContents.push(first);
      whoCards.forEach((card, i) => {
        card.innerHTML = whoContents[i];
      });
    }, 5000);
  }

  // 🔹 Последовательное появление отзывов с эффектом печатания
  const reviewCards = Array.from(document.querySelectorAll(".review-card"));
  const reviewObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        reviewObserver.unobserve(entry.target);
        animateReviewsSequentially(reviewCards, 20);
      }
    });
  }, { threshold: 0.2 });

  const reviewsGrid = document.querySelector(".reviews-grid");
  if (reviewsGrid) reviewObserver.observe(reviewsGrid);

function animateReviewsSequentially(cards, speed) {
  let current = 0;

  function showNextCard() {
    if (current >= cards.length) return;

    const card = cards[current];
    const textEl = card.querySelector(".review-text");
    const fullText = textEl.textContent.trim();

    textEl.textContent = "";
    textEl.style.visibility = "visible";
    card.classList.add("visible", "typing");

    let i = 0;
    const interval = setInterval(() => {
      textEl.textContent += fullText[i];
      i++;
      if (i >= fullText.length) {
        clearInterval(interval);
        card.classList.remove("typing"); // ⬅️ убираем увеличение после завершения
        current++;
        setTimeout(showNextCard, 300);
      }
    }, speed);
  }

  showNextCard();
}
});
document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector('.features-section');
  const image = section.querySelector('.features-image img');
  const items = section.querySelectorAll('.feature-item');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        observer.unobserve(entry.target);

        // 1. Анимация центрального изображения
        image.classList.add('animate-in');

        // 2. Поочерёдный показ feature-item'ов после задержки
        setTimeout(() => {
          items.forEach((item, index) => {
            setTimeout(() => {
              item.classList.add('visible');
            }, index * 250); // задержка между пунктами
          });
        }, 800); // ждём пока закончится popIn
      }
    });
  }, { threshold: 0.4 });

  observer.observe(section);
});
document.addEventListener("DOMContentLoaded", () => {
  const youBoxes = document.querySelectorAll('.you-can .you-box');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        observer.unobserve(entry.target);

        // Появление с задержкой
        youBoxes.forEach((box, index) => {
          box.style.setProperty('--delay', `${index * 0.25}s`);
          setTimeout(() => {
            box.classList.add('visible');
          }, index * 250);
        });
      }
    });
  }, { threshold: 0.2 });

  const section = document.querySelector('.you-can');
  if (section) observer.observe(section);
});

document.addEventListener("DOMContentLoaded", () => {
  const communityBox = document.querySelector('.community-box');
  const listItems = communityBox.querySelectorAll('.community-list li');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        observer.unobserve(entry.target);

        listItems.forEach((item, index) => {
          item.style.setProperty('--delay', `${index * 0.3}s`);
          setTimeout(() => {
            item.classList.add('visible');
          }, index * 300);
        });
      }
    });
  }, { threshold: 0.3 });

  if (communityBox) observer.observe(communityBox);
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
    }, 200); // плавная смена каждые 400 мс
  }

  startCircleLoop();

  // Через 2.5 сек показываем логотип, убираем кружки
  setTimeout(() => {
    clearInterval(interval);
    loaderCircles.classList.add('hidden');
    logo.classList.remove('hidden');
  }, 4500);

  // Через 4.3 сек — загружаем сайт
  setTimeout(() => {
    document.body.classList.add('loaded');
  }, 2300);
});

document.addEventListener("DOMContentLoaded", () => {
  const heroSection = document.querySelector('.hero');
  const heroImg = heroSection.querySelector('.hero-image img');
  const heroTextTop = heroSection.querySelector('.hero-text-top');
  const buttonBlock = heroSection.querySelector('.button-wrapper-left');
  const infoBoxes = heroSection.querySelectorAll('.info-box');

  // Ждём окончания прелоадера (4.3 сек)
  setTimeout(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);

          // Шаг 1: Появляется изображение с прыжком
          heroImg.classList.add('animate-in');

          // Шаг 2: Текстовый блок с рамкой
          setTimeout(() => {
            heroTextTop.classList.add('visible');
          }, 1000);

          // Шаг 3: Кнопка + ссылка
          setTimeout(() => {
            buttonBlock.classList.add('visible');
          }, 1500);

          // Шаг 4: Инфо-боксы по очереди
          infoBoxes.forEach((box, i) => {
            setTimeout(() => {
              box.classList.add('visible');
            }, 1900 + i * 300);
          });
        }
      });
    }, { threshold: 0.3 });

    if (heroSection) observer.observe(heroSection);
  }, 2300); // ⏱ запускаем всё после прелоадера
});
