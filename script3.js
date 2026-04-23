let songs = [
  "songs/song1.mp3",
  "songs/song2.mp3"
];

let index = 0;
let audio = document.getElementById("audio");

function loadSong() {
  audio.src = songs[index];
}

loadSong();

function playPause() {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
}

function nextSong() {
  index = (index + 1) % songs.length;
  loadSong();
  audio.play();
}

function prevSong() {
  index = (index - 1 + songs.length) % songs.length;
  loadSong();
  audio.play();
}