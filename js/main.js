/* =========================================================
   OJT Portfolio — John Clarence R. Dimla
   Edit the data below to add photos, categories or documents.
   ========================================================= */

const IMG = "assets/img/ojt/";

/* ---------- Work categories ---------- */
const CATEGORIES = [
  {
    id: "network",
    title: "networking & cabling",
    color: "red",
    cover: "net-crimping-desk.jpg",
    text: "Measured, cut and crimped RJ45 network cables, tested them with a cable tester and tone tracer, ran new cable lines across rooftops and walls, and helped patch and mount switches.",
    tags: ["RJ45 crimping", "Cable runs", "Switch patching"],
  },
  {
    id: "server",
    title: "server cabinet & rack care",
    color: "navy",
    cover: "srv-rack-dusting-1.jpg",
    text: "Did preventive maintenance on the server cabinet and network rack: dusting the router, switches and NAS, cleaning fans and checking UPS status.",
    tags: ["Preventive maintenance", "UPS check", "NAS & switches"],
  },
  {
    id: "hardware",
    title: "hardware & printer repair",
    color: "teal",
    cover: "hw-printer-diagnostics.jpg",
    text: "Unboxed and set up new printers, cleared paper jams, opened up units for repair, and cleaned, inspected and reassembled desktop PCs, and installed a CCTV camera.",
    tags: ["Printer setup", "PC cleaning", "CCTV install"],
  },
  {
    id: "systems",
    title: "systems & documentation",
    color: "sky",
    cover: "sys-network-config.jpg",
    text: "Checked network settings in Command Prompt, set up and configured routers, monitored print jobs, kept the IT inventory in Excel and wrote weekly reports.",
    tags: ["ipconfig", "Router admin", "Excel inventory"],
  },
  {
    id: "events",
    title: "tech support for events",
    color: "red",
    cover: "evt-projector-setup-1.jpg",
    text: "Prepared and tested the laptop, projector and screen for a company gathering in the warehouse, and packed the equipment up after.",
    tags: ["AV setup", "Projector", "On-site support"],
  },
];

/* ---------- Photos (cat must match a category id, or "milestone") ---------- */
const PHOTOS = [
  ["milestone-certificate.jpg", "milestone", "Certificate of Appreciation handover at SDC with PLV coordinators"],

  ["net-crimping-desk.jpg", "network", "Crimping an RJ45 connector at the IT workbench"],
  ["net-switch-wall-team.jpg", "network", "Running new cables to a wall-mounted switch"],
  ["net-cable-termination.jpg", "network", "Terminating cable ends with the team"],
  ["net-switch-patching.jpg", "network", "Patching and labeling cables on a switch"],
  ["net-crimping-floor-1.jpg", "network", "Crimping a replacement cable on the production floor"],
  ["net-crimping-floor-2.jpg", "network", "Preparing wires before crimping"],
  ["net-rooftop-cable-run-1.jpg", "network", "Running a Belden network cable across the rooftop"],
  ["net-rooftop-cable-run-2.jpg", "network", "Laying out cable along the roof ridge"],
  ["net-rooftop-cable-run-3.jpg", "network", "Rooftop cable run beside the solar panels"],
  ["net-roof-eave-routing-1.jpg", "network", "Routing cable under the roof eave"],
  ["net-roof-eave-routing-2.jpg", "network", "Feeding cable into the building from the roof"],
  ["net-roof-cable-pulling.jpg", "network", "Pulling cable through the roof crawl space"],
  ["net-roof-cable-team.jpg", "network", "Sorting cable slack with a co-intern"],
  ["net-ceiling-cable-pull.jpg", "network", "Pulling cable over the ceiling partition"],
  ["net-wall-cable-routing-1.jpg", "network", "Securing a new cable line along the wall"],
  ["net-wall-cable-routing-2.jpg", "network", "Fastening cable with ties along the pipes"],
  ["net-exterior-cable-run.jpg", "network", "Running cable along the outside of the building"],
  ["net-rooftop-team.jpg", "network", "On the rooftop after finishing the cable run"],
  ["net-rooftop-crew.jpg", "network", "The rooftop cabling crew"],
  ["net-rooftop-check-1.jpg", "network", "Checking the cable path from the upper roof"],
  ["net-rooftop-check-2.jpg", "network", "Rooftop cable run done"],

  ["srv-cabinet-cleaning-1.jpg", "server", "Cleaning the server cabinet"],
  ["srv-cabinet-cleaning-2.jpg", "server", "Dusting the UPS and cabinet fans"],
  ["srv-cabinet-check.jpg", "server", "Checking equipment inside the server cabinet"],
  ["srv-rack-dusting-1.jpg", "server", "Dusting the router and switches in the network rack"],
  ["srv-rack-dusting-2.jpg", "server", "Network rack maintenance"],

  ["hw-printer-diagnostics.jpg", "hardware", "Running printer diagnostics from a laptop"],
  ["hw-printer-unboxing.jpg", "hardware", "Unboxing a new printer"],
  ["hw-printer-setup.jpg", "hardware", "Setting up and testing an Epson printer"],
  ["hw-printer-test-print.jpg", "hardware", "Printing a test page"],
  ["hw-printer-output-check.jpg", "hardware", "Checking printed output with staff"],
  ["hw-printer-paper-jam.jpg", "hardware", "Clearing a paper jam"],
  ["hw-printer-repair-1.jpg", "hardware", "Opening a printer for repair"],
  ["hw-printer-repair-2.jpg", "hardware", "Removing torn paper from a printer"],
  ["hw-printer-repair-3.jpg", "hardware", "Reassembling a repaired printer"],
  ["hw-pc-assembly.jpg", "hardware", "Swapping parts between desktop units"],
  ["hw-pc-inspection.jpg", "hardware", "Inspecting the inside of a system unit"],
  ["hw-pc-troubleshoot-team.jpg", "hardware", "Troubleshooting a desktop with a co-intern"],
  ["hw-pc-cleaning-1.jpg", "hardware", "Cleaning a desktop PC with a blower"],
  ["hw-pc-cleaning-2.jpg", "hardware", "Reconnecting cables after PC cleaning"],
  ["hw-workstation-setup.jpg", "hardware", "Setting up a workstation"],
  ["hw-cctv-install-1.jpg", "hardware", "Installing a CCTV camera at the gate"],
  ["hw-cctv-install-2.jpg", "hardware", "Connecting and aligning the CCTV camera"],

  ["sys-network-config.jpg", "systems", "Checking network configuration with ipconfig"],
  ["sys-router-admin.jpg", "systems", "Working in the router admin page"],
  ["sys-router-setup-1.jpg", "systems", "Setting up a new ASUS router"],
  ["sys-router-setup-2.jpg", "systems", "Going through the ASUS router setup wizard"],
  ["sys-print-job-monitoring.jpg", "systems", "Monitoring a print job on the production floor"],
  ["sys-uv-printer-software.jpg", "systems", "Using the printer software on the production floor"],
  ["sys-inventory-sheet.jpg", "systems", "Updating the IT inventory in Excel"],
  ["sys-weekly-report.jpg", "systems", "Writing the OJT Weekly Progress Report"],
  ["sys-windows-security.jpg", "systems", "Handling a Windows security prompt on a user PC"],

  ["evt-projector-setup-1.jpg", "events", "Preparing the projector for an event"],
  ["evt-projector-setup-2.jpg", "events", "Connecting the laptop and projector"],
  ["evt-projector-setup-3.jpg", "events", "Testing the display setup"],
  ["evt-projector-setup-4.jpg", "events", "Final checks before the event"],
  ["evt-projector-setup-5.jpg", "events", "Packing up the equipment"],
];

/* ---------- Documents ----------
   To add one: put the file in assets/docs/ and set `href`.
   Leave href empty ("") to show it as "to be uploaded". */
const DOCS = [
  { title: "Curriculum Vitae", type: "PDF", href: "assets/docs/John_Clarence_Dimla_Resume.pdf", note: "my latest resume" },
  { title: "OJT Weekly Progress Reports", type: "PDF", href: "", note: "weekly accomplishment reports" },
  { title: "Daily Time Record (DTR)", type: "PDF", href: "", note: "rendered hours" },
  { title: "Certificate of Completion", type: "PDF", href: "", note: "from the host company" },
  { title: "Performance Evaluation", type: "PDF", href: "", note: "supervisor's evaluation" },
  { title: "Memorandum of Agreement", type: "PDF", href: "", note: "PLV × host company" },
  { title: "Training Plan", type: "PDF", href: "", note: "planned tasks & schedule" },
  { title: "Narrative Report", type: "PDF", href: "", note: "final OJT write-up" },
];

/* =========================================================
   Rendering
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);

const catName = (id) =>
  id === "milestone" ? "milestone" : (CATEGORIES.find((c) => c.id === id) || {}).title || id;

/* Work cards */
$("#workGrid").innerHTML = CATEGORIES.map((c, i) => {
  const count = PHOTOS.filter((p) => p[1] === c.id).length;
  return `
  <article class="work__card work__card--${c.color}">
    <button class="work__img" data-filter="${c.id}" aria-label="See ${c.title} photos">
      <img src="${IMG + c.cover}" alt="${c.title}" loading="lazy" />
      <span class="work__count">${count} photos</span>
    </button>
    <div class="work__body">
      <p class="work__num">0${i + 1}</p>
      <h3>${c.title}</h3>
      <p>${c.text}</p>
      <ul class="chips chips--light">${c.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
    </div>
  </article>`;
}).join("");

/* Gallery + filters */
const filters = [{ id: "all", title: "All" }, ...CATEGORIES, { id: "milestone", title: "Milestone" }];
$("#filters").innerHTML = filters
  .map((f, i) => `<button role="tab" aria-selected="${i === 0}" data-filter="${f.id}">${f.title[0].toUpperCase() + f.title.slice(1)}</button>`)
  .join("");

let visible = PHOTOS;

function renderGallery(filter) {
  visible = filter === "all" ? PHOTOS : PHOTOS.filter((p) => p[1] === filter);
  $("#galleryGrid").innerHTML = visible
    .map(
      ([file, cat, cap], i) => `
      <button class="gallery__item${cat === "milestone" ? " gallery__item--wide" : ""}" data-index="${i}">
        <img src="${IMG + file}" alt="${cap}" loading="lazy" />
        <span class="gallery__cap"><em>${catName(cat)}</em>${cap}</span>
      </button>`
    )
    .join("");
  document.querySelectorAll("#filters button").forEach((b) =>
    b.setAttribute("aria-selected", b.dataset.filter === filter)
  );
}
renderGallery("all");

$("#filters").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b) renderGallery(b.dataset.filter);
});

/* Clicking a work card jumps to the gallery, filtered */
$("#workGrid").addEventListener("click", (e) => {
  const b = e.target.closest("[data-filter]");
  if (!b) return;
  renderGallery(b.dataset.filter);
  $("#gallery").scrollIntoView({ behavior: "smooth" });
});

/* Documents */
$("#docsGrid").innerHTML = DOCS.map((d) => {
  const ready = Boolean(d.href);
  const tag = ready ? "a" : "div";
  const attrs = ready ? `href="${d.href}" target="_blank" rel="noopener"` : `aria-disabled="true"`;
  return `
  <${tag} class="doc ${ready ? "" : "doc--pending"}" ${attrs}>
    <span class="doc__type">${d.type}</span>
    <h3>${d.title}</h3>
    <p>${d.note}</p>
    <span class="doc__status">${ready ? "open ↗" : "to be uploaded"}</span>
  </${tag}>`;
}).join("");

/* =========================================================
   Lightbox
   ========================================================= */
const lb = $("#lightbox");
let current = 0;

function openLightbox(i) {
  current = (i + visible.length) % visible.length;
  const [file, cat, cap] = visible[current];
  $("#lightboxImg").src = IMG + file;
  $("#lightboxImg").alt = cap;
  $("#lightboxCap").innerHTML = `<em>${catName(cat)}</em> ${cap} <span>${current + 1} / ${visible.length}</span>`;
  lb.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  lb.hidden = true;
  document.body.style.overflow = "";
}

$("#galleryGrid").addEventListener("click", (e) => {
  const b = e.target.closest(".gallery__item");
  if (b) openLightbox(Number(b.dataset.index));
});
$(".lightbox__close").addEventListener("click", closeLightbox);
$(".lightbox__nav--prev").addEventListener("click", () => openLightbox(current - 1));
$(".lightbox__nav--next").addEventListener("click", () => openLightbox(current + 1));
lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") openLightbox(current - 1);
  if (e.key === "ArrowRight") openLightbox(current + 1);
});

/* =========================================================
   Nav + reveal
   ========================================================= */
const toggle = $(".nav__toggle");
toggle.addEventListener("click", () => {
  const open = document.body.classList.toggle("menu-open");
  toggle.setAttribute("aria-expanded", open);
});
document.querySelectorAll(".nav__links a").forEach((a) =>
  a.addEventListener("click", () => document.body.classList.remove("menu-open"))
);

window.addEventListener("scroll", () => {
  document.body.classList.toggle("scrolled", window.scrollY > 40);
});

const io = new IntersectionObserver(
  (entries) => entries.forEach((en) => en.isIntersecting && en.target.classList.add("in")),
  { threshold: 0.12 }
);
document.querySelectorAll(".folder, .section, .work__card").forEach((el) => {
  el.classList.add("reveal");
  io.observe(el);
});
