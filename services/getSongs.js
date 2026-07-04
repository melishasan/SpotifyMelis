const db = require("./dbConnect");
const searchByGenre = require("../spotify/searchByGenre");

async function getMultiple(genre) {
  console.log("Genre:", genre);

  let songs = await db.query("SELECT * FROM songs WHERE genre = ?", [genre]);
  console.log("Songs found in DB:", songs.length);

  if (songs.length > 0) {
    return { source: "database", data: songs };
  }

  const spotifySongs = await searchByGenre(genre);
  console.log("Songs fetched from Spotify:", spotifySongs.length);

  for (const song of spotifySongs) {
    console.log("Saving:", song.title);

    await db.query(
        `INSERT IGNORE INTO songs
        (spotify_id, title, artist, album, genre, image_url, spotify_url, preview_url)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            song.spotify_id ?? null,
            song.title ?? null,
            song.artist ?? null,
            song.album ?? null,
            song.genre ?? null,
            song.image_url ?? null,
            song.spotify_url ?? null,
            song.preview_url ?? null,
          ]
    );
  }

  console.log("Looking for genre:", genre);

  songs = await db.query("SELECT * FROM songs WHERE genre = ?", [genre]);

  console.log("Found", songs.length, "songs in database");

  return { source: "spotify_then_database", data: songs };
}

module.exports = {
  getMultiple,
};