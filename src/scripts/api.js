const API_URL = "https://openmusic-fake-api.onrender.com/api/musics";

export async function fetchAlbums() {
  const response = await fetch(API_URL);
  const albums = await response.json();
  return albums;
}
