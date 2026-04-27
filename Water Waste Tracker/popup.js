const ML_PER_QUERY = 19.80517;
const GAL_PER_QUERY = 0.0052319724062;

browser.storage.local.get({ queryCount: 0 }).then((data) => {
  const count = data.queryCount;
  document.getElementById("queries").textContent = count;
  document.getElementById("ml").textContent = (count * ML_PER_QUERY).toFixed(2);
  document.getElementById("gals").textContent = (count * GAL_PER_QUERY).toFixed(4);
});

document.getElementById("reset").addEventListener("click", () => {
  browser.storage.local.set({ queryCount: 0 }).then(() => {
    document.getElementById("queries").textContent = 0;
    document.getElementById("ml").textContent = "0.00";
    document.getElementById("gals").textContent = "0.0000";
  });
});