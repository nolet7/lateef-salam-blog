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

const jobForm = document.querySelector("#job-description-form");
const jobSubmit = jobForm.querySelector("button");
const jobStatus = jobForm.querySelector('[role="status"]');
jobSubmit.disabled = false;
jobForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = new FormData(jobForm);
  jobSubmit.disabled = true;
  jobStatus.textContent = "Sending job description…";
  try {
    const response = await fetch("/api/job-description", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: data.get("email").trim(),
        description: data.get("description").trim(),
      }),
    });
    if (!response.ok) throw new Error("Email submission failed");
    jobForm.reset();
    jobStatus.textContent = "Your job description was sent to Lateef for review. He’ll follow up using the email you provided.";
  } catch {
    jobStatus.textContent = "The description could not be sent. Your text is still here. Please try again.";
  } finally {
    jobSubmit.disabled = false;
  }
});
