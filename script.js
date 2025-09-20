// Geri sayım
const countdown = document.getElementById('countdown');
const weddingDate = new Date("Oct 4, 2025 19:00:00").getTime();

const interval = setInterval(function() {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  countdown.innerHTML = days + "g " + hours + "s " + minutes + "d " + seconds + "sn ";

  if (distance < 0) {
    clearInterval(interval);
    countdown.innerHTML = "Mutlu Birliktelik Başladı!";
  }
}, 1000);
