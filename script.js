const sendBtn = document.getElementById("sendBtn");
const messageInput = document.getElementById("messageInput");
const chatBox = document.getElementById("chatBox");

// Array of colors for friends' messages
const friendColors = [
  "#f28b82", // red
  "#fbbc04", // orange
  "#fff475", // yellow
  "#ccff90", // green
  "#a7ffeb", // teal
  "#cbf0f8", // blue
  "#aecbfa", // light blue
  "#d7aefb", // purple
];

sendBtn.addEventListener("click", sendMessage);
messageInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});

function sendMessage() {
  const message = messageInput.value.trim();
  if (message === "") return;

  appendMessage(message, "user");
  messageInput.value = "";
  scrollToBottom();

  setTimeout(() => {
    const reply = getBotReply(message);
    appendMessage(reply, "bot");
    scrollToBottom();
  }, 700);
}

// Append message with different colors for friends (user)
function appendMessage(text, sender) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);

  if (sender === "user") {
    // Pick a random color from friendColors for each user message
    const randomColor = friendColors[Math.floor(Math.random() * friendColors.length)];
    msg.style.backgroundColor = randomColor;
    msg.style.color = "#000"; // black text for better contrast on bright colors
  }

  msg.textContent = text;
  chatBox.appendChild(msg);
}

function scrollToBottom() {
  chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotReply(input) {
  const text = input.toLowerCase();

  if (text.includes("hello") || text.includes("hi")) {
    return "Hello! How can I assist you today?";
  }
  if (text.includes("how are you")) {
    return "I'm just a bot, but I'm doing great! Thanks for asking.";
  }
  if (text.includes("time")) {
    return `Current time is: ${new Date().toLocaleTimeString()}`;
  }
  if (text.includes("date")) {
    return `Today's date is: ${new Date().toLocaleDateString()}`;
  }
  if (text.includes("your name")) {
    return "I'm ChatBot 3000.";
  }
  if (text.includes("weather")) {
    return "I don't have weather data, but it's always sunny inside here!";
  }

  return "Sorry, I didn't understand that. Try asking something else!";
}
