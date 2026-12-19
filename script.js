
/* ===== EDIT HERE =====
   VIDEOS: add one line per video: {id:"YOUTUBE_VIDEO_ID", title:"Short title"} (add short:true for vertical Shorts)
   (the ID is the part after v= in a YouTube link, or after /shorts/)
   DECK_URL: path or link to your strategy deck PDF, e.g. "assets/strategy-deck.pdf" */
const VIDEOS = [
  {id:"sLByhEpQLc8", title:"The Proposal"},
  {id:"bIRUONNt6Uc", title:"Curious Eyes"},
  {id:"fhKrsJ_goHQ", title:"EC VNC"},
];
  // {id:"dQw4w9WgXcQ", title:"Example video"},
const DECK_URL = "";
/* ===================== */
const list = document.getElementById("video-list");
if (!VIDEOS.length) { for (let i = 0; i < 3; i++) list.insertAdjacentHTML("beforeend", '<div class="ph">Video coming soon</div>'); }
else {
  VIDEOS.forEach(v => {
    const b = document.createElement("button");
    b.className = "vid" + (v.short ? " short" : ""); b.setAttribute("aria-label", "Play video: " + v.title);
    b.innerHTML = '<img src="https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg" alt="" loading="lazy" width="480" height="360"><span></span>';
    b.onclick = () => {
  b.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + v.id + '?autoplay=1&rel=0&playsinline=1" title="' + v.title + '" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>';
  b.onclick = null;
};
    list.appendChild(b);
  });
}
if (DECK_URL) {
  const a = document.getElementById("deck-link");
  a.href = DECK_URL; a.removeAttribute("aria-disabled");
  document.getElementById("deck-note").textContent = "A look at how I plan and structure a campaign.";
}
const toTop = document.getElementById("top");
addEventListener("scroll", () => toTop.classList.toggle("show", scrollY > 600), {passive:true});
toTop.onclick = () => scrollTo({top:0});

/* Clients banner: repeat the logos so the strip never runs out */
const track = document.querySelector(".track");
if (track) {
  const originals = [...track.children];
  for (let i = 0; i < 3; i++) {
    originals.forEach(li => {
      const copy = li.cloneNode(true);
      copy.classList.add("dup");
      copy.setAttribute("aria-hidden", "true");
      copy.querySelectorAll("img").forEach(img => { img.alt = ""; img.loading = "eager"; });
      track.appendChild(copy);
    });
  }
}