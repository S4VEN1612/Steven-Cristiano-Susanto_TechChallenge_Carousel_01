$(document).ready(function () {
  //   CAROUSEL
  let index = 0;
  const total = $(".slide").length;

  function showSlide(i) {
    $(".slides").css("transform", "translateX(" + -i * 100 + "%)");
    $(".dot").removeClass("active");
    $(".dot").eq(i).addClass("active");
  }

  $(".next").click(function () {
    index++;
    if (index >= total) index = 0;
    showSlide(index);
  });

  $(".prev").click(function () {
    index--;
    if (index < 0) index = total - 1;
    showSlide(index);
  });

  $(".dot").click(function () {
    index = $(this).data("index");
    showSlide(index);
  });

  //   COUNTDOWN
  // Tentukan waktu target (masih lama, aman saat dikumpulkan)
  let targetTime = new Date();
  targetTime.setDate(targetTime.getDate() + 0); // HARI
  targetTime.setHours(targetTime.getHours() + 1); // JAM
  targetTime.setMinutes(targetTime.getMinutes() + 0); // MENIT
  targetTime.setSeconds(targetTime.getSeconds() + 0); // DETIK

  let timer = setInterval(function () {
    let now = new Date();
    let distance = targetTime - now;

    // Jika waktu habis
    if (distance <= 0) {
      clearInterval(timer);

      //   $("#content").html('<div class="finished">🎉 Countdown Selesai!</div>')
      window.location.href = "finished.html";

      return;
    }

    // Hitung waktu
    let days = Math.floor(distance / (1000 * 60 * 60 * 24));
    let hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );
    let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Tampilkan ke HTML (pakai jQuery)
    $("#days").text(days);
    $("#hours").text(hours);
    $("#minutes").text(minutes);
    $("#seconds").text(seconds);
  }, 1000);
});
