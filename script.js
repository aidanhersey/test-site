// Demo JavaScript with event tracking
const btn = document.getElementById("trackBtn");

btn.addEventListener("click", () => {
  alert("Button clicked!");

  // Custom Google Analytics event
  gtag('event', 'button_click', {
    'event_category': 'interaction',
    'event_label': 'Demo Button'
  });
});
