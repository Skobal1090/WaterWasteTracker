browser.runtime.onMessage.addListener((message) => {
  if (message.type === "query_sent") {
    browser.storage.local.get({ queryCount: 0 }).then((data) => {
      browser.storage.local.set({
        queryCount: data.queryCount + 1
      });
    });
  }
});