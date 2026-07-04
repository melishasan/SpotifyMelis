const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user"));

if (!token) {
  window.location.href = "/login.html";
}

const genreSelect = document.getElementById("genreSelect");
const searchBtn = document.getElementById("searchBtn");
const songsContainer = document.getElementById("songs");
const statusText = document.getElementById("status");
const logoutBtn = document.getElementById("logoutBtn");
const welcomeText = document.getElementById("welcomeText");

if (user?.username) {
  welcomeText.textContent = `Welcome back, ${user.username}`;
}

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  window.location.href = "/login.html";
});

searchBtn.addEventListener("click", async () => {
  const genre = genreSelect.value;

  songsContainer.innerHTML = "";
  statusText.textContent = "Loading songs...";

  try {
    const response = await fetch(`/songs/${genre}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();
    const songs = result.data || result;

    if (!response.ok) {
      statusText.textContent = result.message || "Could not load songs.";
      return;
    }

    if (!songs.length) {
      statusText.textContent = "No songs found.";
      return;
    }

    statusText.textContent = `Showing ${songs.length} ${genre} songs`;

    songs.forEach((song) => {
      const card = document.createElement("article");
      card.className = "song-card";

      card.innerHTML = `
        <img src="${song.image_url || "https://via.placeholder.com/300"}" alt="${song.title}" />
        <div class="song-info">
          <h3>${song.title}</h3>
          <p>${song.artist}</p>
          <span>${song.album}</span>
          <a href="${song.spotify_url}" target="_blank">Open in Spotify</a>
        </div>
      `;

      songsContainer.appendChild(card);
    });
  } catch (error) {
    console.error(error);
    statusText.textContent = "Something went wrong.";
  }
});