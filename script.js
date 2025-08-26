const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progressContainer = document.getElementById("progress-container");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volumeControl = document.getElementById("volume");
const playlistEl = document.getElementById("playlist");

// Songs list
const songs = [
  { title: "Song One", artist: "Artist A", src: "/" },
  { title: "Song Two", artist: "Artist B", src: "music/song2.mp3" },
  { title: "Song Three", artist: "Artist C", src: "music/song3.mp3" }
];

let songIndex = 0;
let isPlaying = false;

// Load song
function loadSong(song) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;
}

// Play song
function playSong() {
  isPlaying = true;
  audio.play();
  playBtn.textContent = "⏸"; 
}

// Pause song
function pauseSong() {
  isPlaying = false;
  audio.pause();
  playBtn.textContent = "▶️";
}

// Next song
function nextSong() {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
  updatePlaylist();
}

// Prev song
function prevSong() {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
  updatePlaylist();
}

// Update progress bar
function updateProgress(e) {
  const { duration, currentTime } = e.srcElement;
  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;

  // Update time
  let min = Math.floor(currentTime / 60);
  let sec = Math.floor(currentTime % 60);
  if (sec < 10) sec = `0${sec}`;
  currentTimeEl.textContent = `${min}:${sec}`;

  if (duration) {
    let dMin = Math.floor(duration / 60);
    let dSec = Math.floor(duration % 60);
    if (dSec < 10) dSec = `0${dSec}`;
    durationEl.textContent = `${dMin}:${dSec}`;
  }
}

// Set progress by click
function setProgress(e) {
  const width = this.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
}

// Volume control
volumeControl.addEventListener("input", (e) => {
  audio.volume = e.target.value;
});

// Playlist
function buildPlaylist() {
  songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.textContent = `${song.title} - ${song.artist}`;
    li.addEventListener("click", () => {
      songIndex = index;
      loadSong(songs[songIndex]);
      playSong();
      updatePlaylist();
    });
    playlistEl.appendChild(li);
  });
}

function updatePlaylist() {
  const items = playlistEl.querySelectorAll("li");
  items.forEach((item, index) => {
    item.classList.remove("active");
    if (index === songIndex) item.classList.add("active");
  });
}

// Event listeners
playBtn.addEventListener("click", () => (isPlaying ? pauseSong() : playSong()));
prevBtn.addEventListener("click", prevSong);
nextBtn.addEventListener("click", nextSong);
audio.addEventListener("timeupdate", updateProgress);
progressContainer.addEventListener("click", setProgress);
audio.addEventListener("ended", nextSong); // autoplay

// Init
loadSong(songs[songIndex]);
buildPlaylist();
updatePlaylist();
