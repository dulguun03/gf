onload = () => {
  document.body.classList.remove("container");
};

const yes = document.getElementById("yesButton");
const no = document.getElementById("noButton");
const dis = document.getElementById("ques");
const msg = document.getElementById("idk");

yes.addEventListener("click", () => {
  yes.style.display = "none";
  no.style.display = "none";
  msg.innerText = "I knew You Would Say Yes";
  msg.style.fontSize = "60px";
  msg.style.marginBottom = "560px";
  dis.style.width = "fit-content";
});

// yes.addEventListener("click", () => {
//   dis.style.display = "none";
//   const div = document.createElement("div");
//   document.div.classList.add("animate");
//   const h2 = document.createElement("h2");
//   h2.innerText = "Knew You Would Say Yes";
//   h2.style.position = "fixed";
//   h2.style.bottom = "560px";
//   h2.style.textAlign = "center";
//   h2.style.alignItems = "center";
//   h2.style.fontSize = "60px";
//   div.appendChild(h2);
//   document.body.appendChild(div);
// });

// no.addEventListener("click", () => {
//   const div = document.createElement("div");
//   div.style.zIndex = 999;
//   div.style.background = "white";
//   div.style.width = "100%";
//   div.style.height = "100%";
//   div.style.position = "fixed";
//   div.style.top = 0;
//   div.style.left = 0;
//   const h2 = document.createElement("h2");
//   h2.textContent = "Why";
//   h2.style.textAlign = "center";
//   h2.style.alignItems = "center";
//   h2.style.fontSize = "60px";
//   h2.style.marginTop = "100px";
//   div.appendChild(h2);
//   document.body.appendChild(div);
// });

no.addEventListener("click", () => {
  no.style.display = "none";
});