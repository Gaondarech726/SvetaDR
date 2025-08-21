let btn = document.querySelector(".press");
let sveta = document.querySelector(".sveta");
let imgsveta = sveta.querySelector(".img");
let textsveta = sveta.querySelector("p");
let arrow = document.querySelector(".arrow");
let arrowLeft = document.querySelector(".arrow__left");
let video = document.querySelector(".Face");

btn.addEventListener("click", () => {
  const intervalId = setInterval(() => {
    sveta.style.animation = "an 2s linear forwards";

    sveta.addEventListener(
      "animationend",
      () => {
        sveta.style.animation = "";
        clearInterval(intervalId);

        sveta.style.left = "0px";
      },
      { once: true }
    );
  }, 300);
  setInterval(() => {
    if (video.paused) {
      video.play().catch((err) => console.log("Видео не запустилось:", err));
    }
  }, 250);
});

function playAudio() {
  var audio = document.getElementById("myAudio");
  audio.play();
}
