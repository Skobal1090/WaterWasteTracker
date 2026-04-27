browser.storage.local.get({ total: 0}).then((data) => {
  document.getElementById("total").textContent = data.total;
});

document.getElementById("reset").addEventListener("click", () => {
  browser.storage.local.set({ total: 0}).then(() => {
    document.getElementById("total").textContent = 0;
  });
});