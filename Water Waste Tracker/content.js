function notifyBackground() {
  browser.runtime.sendMessage({ type: "query_sent" });
}

// Watch for the send button click
document.addEventListener("click", (e) => {
  const btn = e.target.closest('button[data-testid="send-button"]');
  if (btn) notifyBackground();
}, true);

// Watch for Enter key in the textarea
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    const active = document.activeElement;
    if (active && active.id === "prompt-textarea") {
      notifyBackground();
    }
  }
}, true);