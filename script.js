const status = document.querySelector(".status");
const reply = document.querySelector(".reply");

setTimeout(() => {
  status.textContent = "Resolved";
  status.classList.add("resolved");
  reply.hidden = false;
}, 2000);