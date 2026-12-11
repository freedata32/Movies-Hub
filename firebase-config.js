// Firebase console se apni values yahan paste karein (README dekhein)
const firebaseConfig = {
  apiKey: "AIzaSyCzPWlaaz7aMEZ5rM1QXMjj_SFsq9r5mps",
  authDomain: "movie-803f8.firebaseapp.com",
  databaseURL: "https://movie-803f8-default-rtdb.firebaseio.com",
  projectId: "movie-803f8",
  storageBucket: "movie-803f8.firebasestorage.app",
  messagingSenderId: "434394096592",
  appId: "1:434394096592:web:355e87a445944c4bf50fd5"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();

// Video link ko player mein badalne ka helper (website aur admin dono use karte hain)
function playerHTML(url) {
  if (!url) return '<p class="muted">Is ke liye video link nahi hai.</p>';
  if (/\.(mp4|webm|m3u8|mkv)(\?.*)?$/i.test(url))
    return `<video controls playsinline autoplay src="${url}"></video>`;
  return `<iframe src="${url}" allowfullscreen allow="autoplay; fullscreen"></iframe>`;
}
