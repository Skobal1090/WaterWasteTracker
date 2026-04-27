const RATE = 19.80517

browser.runtime.onMessage.addListener((message) => {
  if (message.type === "query_sent") {
    browser.storage.local.get({ total: 0}).then((data) => {
      const today = new Date().toDateString();

      browser.storage.local.set({
        total: data.total + RATE
      });
    });
  }
});