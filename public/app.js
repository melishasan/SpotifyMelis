const genreSelect = document.getElementById("genreSelect");
const searchBtn = document.getElementById("searchBtn");
const songsContainer = document.getElementById("songs");
const statusText = document.getElementById("status");

searchBtn.addEventListener("click", async () => {
  const genre = genreSelect.value;

  songsContainer.innerHTML = "";
  statusText.textContent = "Loading songs...";

  try {
    const response = await fetch(`/songs/${genre}`);
    const result = await response.json();

    const songs = result.data || result;

    if (!songs.length) {
      statusText.textContent = "No songs found.";
      return;
    }

    statusText.textContent = `Showing ${songs.length} ${genre} songs`;

    songs.forEach((song) => {
      const card = document.createElement("div");
      card.className = "song-card";

      card.innerHTML = `
        <img src="${song.image_url || ""}" alt="${song.title}" />
        <h3>${song.title}</h3>
        <p><strong>Artist:</strong> ${song.artist}</p>
        <p><strong>Album:</strong> ${song.album}</p>
        <a href="${song.spotify_url}" target="_blank">Open in Spotify</a>
      `;

      songsContainer.appendChild(card);
    });
  } catch (error) {
    console.error(error);
    statusText.textContent = "Something went wrong.";
  }
});