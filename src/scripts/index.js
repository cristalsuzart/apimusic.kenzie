import { applyInputRangeStyle } from "./inputRange.js";
import { initThemeToggle } from "./theme.js";
import { fetchAlbums } from "./api.js";

function createAlbumCard({ title, genre, band, price, img }) {
  const card = document.createElement("li");
  card.className = "album-card";
  card.innerHTML = `
    <img class="album-card__cover" src="${img}" alt="Capa do álbum ${title}" />
    <h3 class="album-card__title">${title}</h3>
    <p class="album-card__details">
      <span>${band}</span>
      <span>${genre}</span>
    </p>
    <div class="album-card__footer">
      <span class="album-card__price">R$ ${price.replace(".", ",")}</span>
      <button class="album-card__buy" type="button">Comprar</button>
    </div>
  `;
  return card;
}

function renderAlbums(albums) {
  const albumsList = document.querySelector(".albums__list");
  albumsList.innerHTML = "";

  albums.forEach((album) => {
    albumsList.appendChild(createAlbumCard(album));
  });
}

function applyPriceFilter(albumList) {
  const priceRange = document.querySelector("#price-range");
  const priceValueDisplay = document.querySelector("#price-filter-value");

  const updateAlbumsByPrice = () => {
    const maxPrice = Number(priceRange.value);
    priceValueDisplay.textContent = `R$ ${maxPrice}`;

    const filteredAlbums = albumList.filter(
      (album) => Number(album.price) <= maxPrice
    );
    renderAlbums(filteredAlbums);
  };

  priceRange.addEventListener("input", updateAlbumsByPrice);
  updateAlbumsByPrice();
}

async function routine() {
  applyInputRangeStyle();
  initThemeToggle();

  const albumList = await fetchAlbums();
  applyPriceFilter(albumList);
}

routine();
