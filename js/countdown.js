// Tentukan tanggal pelaksanaan event
const eventDate = new Date("June 21, 2027 06:00:00").getTime();

// Jalankan countdown setiap detik
const countdown = setInterval(function() {
    const now = new Date().getTime();
    const distance = eventDate - now;

    // Hitung waktu
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");

    // Jika waktu event sudah tiba
    if (distance <= 0) {
        clearInterval(countdown);

        document.querySelector(".countdown-container > p").textContent = "THE EVENT HAS STARTED!";
        document.querySelector(".countdown").style.display = "none";
    }
}, 1000);
