
var SHOP_PHONE = "+19024412551";
var ICONS = {
  screen: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  battery: '<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 11v2M10 11v2"/>',
  plug: '<path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0V8zM12 17v5"/>',
  camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  speaker: '<path d="M11 5 6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
  power: '<path d="M18.36 6.64a9 9 0 1 1-12.73 0M12 2v10"/>',
  case: '<rect x="6" y="2" width="12" height="20" rx="3"/><circle cx="10" cy="6" r="1.6"/>',
  scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M3 12h18"/>',
  software: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  tablet: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M11 18h2"/>',
  droplet: '<path d="M12 2.7 17.66 8.36a8 8 0 1 1-11.31 0z"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>'
};
function icon(name){
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + "</svg>";
}
var SERVICES = [
  { name: "Screen repair & replacement", icon: "screen", blurb: "Cracked, shattered, or unresponsive screens replaced so your phone looks and feels new again." },
  { name: "Battery replacement", icon: "battery", blurb: "Battery draining fast or shutting off early? A fresh battery brings back all-day power." },
  { name: "Charging port repair", icon: "plug", blurb: "Loose cable, slow charging, or no charge at all — we repair and replace charging ports." },
  { name: "Camera repair", icon: "camera", blurb: "Blurry photos, cracked lens, or a camera that won't open — front and rear cameras fixed." },
  { name: "Microphone & speaker repair", icon: "speaker", blurb: "People can't hear you, or you can't hear them? We fix microphones, earpieces, and loudspeakers." },
  { name: "Power button repair", icon: "power", blurb: "Stuck, loose, or unresponsive power buttons repaired or replaced." },
  { name: "Case repair", icon: "case", blurb: "Bent frames, damaged housings, and worn-out backs restored or replaced." },
  { name: "Diagnostic scan", icon: "scan", blurb: "Not sure what's wrong? We scan and test your device to find the fault before you spend on parts." },
  { name: "Software problems", icon: "software", blurb: "Boot loops, update failures, frozen screens, and other software issues sorted out." },
  { name: "Tablet repair", icon: "tablet", blurb: "Screens, batteries, ports, and more for iPads and Android tablets." },
  { name: "Water damage repair", icon: "droplet", blurb: "Dropped it in water? Bring it in as soon as you can — the sooner we see it, the better the chances." }
];
var grid = document.getElementById("serviceGrid");
SERVICES.forEach(function(s){
  var card = document.createElement("article");
  card.className = "service";
  card.innerHTML =
    '<span class="icon">' + icon(s.icon) + "</span>" +
    "<h3>" + s.name + "</h3>" +
    "<p>" + s.blurb + "</p>" +
    '<a class="quote-btn" href="tel:' + SHOP_PHONE + '">' + icon("phone") + "Get a quote — call (902) 441-2551</a>" +
    '<span class="quote-text">' + icon("phone") + "Get a quote — call (902) 441-2551</span>";
  grid.appendChild(card);
});
