const axios = require("axios");
const getToken = require("./getToken");

async function searchByGenre(genre) {
  const token = await getToken();

  const response = await axios.get("https://api.spotify.com/v1/search", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {
      q: `genre:${genre}`,
      type: "track",
      limit: 10,
    },
  });

  return response.data.tracks.items.map((track) => ({
    spotify_id: track.id,
    title: track.name,
    artist: track.artists.map((artist) => artist.name).join(", "),
    album: track.album.name,
    image_url: track.album.images[0]?.url || null,
    spotify_url: track.external_urls.spotify,
    preview_url: track.preview_url,
    genre,
  }));
}

module.exports = searchByGenre;