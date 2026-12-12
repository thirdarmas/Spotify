// Record local demo interactions in the browser console.
function recordEvent(eventType) {
  const eventData = {
    event: eventType,
    page: window.location.pathname,
    timestamp: new Date().toISOString(),
  };

  console.log("Simulation Event:", eventData);
}

document.addEventListener("DOMContentLoaded", function () {
  recordEvent("PAGE_VISIT");
});

document.addEventListener("click", function (event) {
  const target = event.target.closest("button, a");

  if (!target) return;

  const eventType = target.dataset.demoEvent || "INTERFACE_CLICK";

  recordEvent(eventType);
});
