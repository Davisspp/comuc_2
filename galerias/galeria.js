/* ------- CARROSSEL ------- */

const cards = document.querySelector('.cards');
const dots = document.querySelectorAll('.dot');
const cardList = document.querySelectorAll('.card');

let index = 0;
const total = dots.length;

function updateCarousel() {
  cards.style.transform = `translateX(-${index * 270}px)`;
  dots.forEach(d => d.classList.remove('active'));
  dots[index].classList.add('active');
}

/* ------- TROCA DE FUNDO E TEXTOS ------- */

const bg = document.querySelector(".bg");
const title = document.querySelector(".title");
const subtitle = document.querySelector(".subtitle");
const description = document.querySelector(".description");

function updateContentFromCard(card) {
  bg.style.opacity = 0;

  setTimeout(() => {
    bg.src = card.dataset.bg;
    bg.style.opacity = 1;
  }, 200);

  title.textContent = card.dataset.title;
  subtitle.textContent = card.dataset.sub;
  description.textContent = card.dataset.desc;
}

/* Clique manual */
cardList.forEach((card, i) => {
  card.addEventListener("click", () => {
    index = i;
    updateCarousel();
    updateContentFromCard(card);
  });
});

/* Botões */
document.querySelector('.next').onclick = () => {
  index = (index + 1) % total;
  updateCarousel();
  updateContentFromCard(cardList[index]);
};

document.querySelector('.prev').onclick = () => {
  index = (index - 1 + total) % total;
  updateCarousel();
  updateContentFromCard(cardList[index]);
};

/* ------- AUTO CHANGE A CADA 5s ------- */

setInterval(() => {
  index = (index + 1) % total;
  updateCarousel();
  updateContentFromCard(cardList[index]);
}, 5000);
