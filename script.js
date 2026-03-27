let box = Array.from(document.querySelectorAll(".box"));
let caption = [...document.querySelectorAll(".caption")];
let captionNegative = [...document.querySelectorAll(".captionNegative")];
let whiteBoard = document.querySelector(".whiteBoard");
let header = document.querySelector(".header");

setTimeout(() => {
  whiteBoard.classList.add("deactive");
}, 250);

setTimeout(() => {
  whiteBoard.classList.add("close");
  header.classList.add("active");
}, 500);

setTimeout(() => {
  box[0].classList.add("active");
}, 1000);

setTimeout(() => {
  caption[0].classList.add("active");
}, 1400);

// ------------------------------------------------------------

// window.addEventListener("scroll", () => {
//   box.forEach((sec, index) => {
//     let boxTop = sec.getBoundingClientRect().top;
//     let windowHeight = window.innerHeight;

//     if (boxTop < windowHeight / 2) {
//       box[index].classList.add("active");

//       setTimeout(() => {
//         caption[index]?.classList.add("active");
//         captionNegative[index]?.classList.add("active");
//       }, 1000);
//     }
//   });
// });
// ------------------------------------------------------------

window.addEventListener("scroll", () => {
  for (let o = 1; o < box.length; o++) {
    let boxTop = box[o].getBoundingClientRect();
    let windowHeight = window.innerHeight;

    if (boxTop.top < windowHeight / 2) {
      box[o].classList.add("active");

      setTimeout(() => {
        caption[o]?.classList.add("active");
        captionNegative[o]?.classList.add("active");
      }, 500);
    }
  }
});
