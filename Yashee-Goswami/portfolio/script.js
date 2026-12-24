const hello = document.querySelector("#hello");

hello.addEventListener("click", function () {
  document.querySelector("#message").textContent =
    "Hi! Thanks for visiting. Try my calculator in the Projects section.";
});
