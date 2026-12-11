const globe = document.querySelector("#globe");
const button = document.querySelector("#shake");
const message = document.querySelector("#message");

const messages = [
  "Inner world has much more SPACE than the Space itself is in.",
  "If you want to meet someone who is beautiful, just look at the mirror.",
  "Stars, stars, so many many, many, stars!!! said asntronout after falling to a black hole.",
  "The universe is a vast and mysterious place, full of wonders waiting to be discovered.",
  "If you are wondering why you keep failing, the main reason is that achievement won't taste so good if you don't any failure.",
  "What's up? Just keep in mind even though night is Dark, you won't see stars in the morning.",
  "Yo, sorry for the inconvenience, but I have to tell you that the universe is expanding, and so is your potential.",
  "The more you know, the more you realize you don't know.",
  "Without darkness, there can be no light. Without failure, there can be no success.",
  "My cat died, but, that doesn't mean it is gone forever, he is still living in my personal space!"
];

button.addEventListener("click", () => {
  globe.classList.add("shaking");
  setTimeout(() => globe.classList.remove("shaking"), 600);

  const pick = Math.floor(Math.random() * messages.length);
  message.textContent = messages[pick];
});