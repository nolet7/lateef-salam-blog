const form = document.querySelector("#recruiter-form");
const input = document.querySelector("#recruiter-message");
const send = form.querySelector("button");
const log = document.querySelector("#chat-log");
const status = document.querySelector("#chat-status");
let history = [];

function addMessage(text, speaker) {
  const message = document.createElement("p");
  message.className = "chat-message";
  if (speaker === "visitor") message.classList.add("visitor");
  message.textContent = text;
  log.append(message);
  log.scrollTop = log.scrollHeight;
}

input.disabled = false;
send.disabled = false;
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const message = input.value.trim();
  if (!message || send.disabled) return;
  const nextHistory = [...history, { role: "user", content: message }].slice(-11);
  send.disabled = true;
  status.textContent = "Preparing a reply…";
  try {
    const response = await fetch("/api/recruiter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: nextHistory }),
    });
    if (!response.ok) throw new Error("Chat request failed");
    const { reply } = await response.json();
    history = [...nextHistory, { role: "assistant", content: reply }];
    input.value = "";
    addMessage(message, "visitor");
    addMessage(reply, "assistant");
    status.textContent = "";
  } catch {
    status.textContent = "The assistant is temporarily unavailable. Your message is still here.";
  } finally {
    send.disabled = false;
  }
});
