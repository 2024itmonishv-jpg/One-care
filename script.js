const botBubble = document.querySelector("#botBubble");
const quickActions = document.querySelectorAll(".mini-chat button");
const floatingChat = document.querySelector(".floating-chat");

quickActions.forEach((button) => {
  button.addEventListener("click", () => {
    botBubble.textContent = button.dataset.reply;
  });
});

floatingChat.addEventListener("click", () => {
  document.querySelector("#ai").scrollIntoView({ behavior: "smooth", block: "center" });
  botBubble.textContent = "Hello, I am MedVault AI. Choose a quick action and I will show how I can help.";
});
