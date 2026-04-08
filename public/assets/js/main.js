
/* global $, bootstrap */

const dummy = {
  inplay: {
    cricket: [
      { statusType:"live", league:"Twenty20 Big Bash", o1a:"3.55", o1aC:"19", o1b:"3.6", o1bC:"574", oxa:"3.1", oxaC:"165", oxb:"3.25", oxbC:"6", o2a:"7.2", o2aC:"805", o2b:"7.4", o2bC:"22" },
      { statusType:"live", league:"Women's Premier ...", o1a:"3.4", o1aC:"10", o1b:"990", o1bC:"5", oxa:"14.5", oxaC:"4", oxb:"990", oxbC:"6", o2a:"3.9", o2aC:"20", o2b:"990", o2bC:"5" },
      { statusType:"live", teamA:"India U19", teamB:"USA U19", o1a:"1.01", o1aC:"19,919", o1b:"-", o1bC:"", oxa:"-", oxaC:"", oxb:"-", oxbC:"", o2a:"300", o2aC:"15", o2b:"-", o2bC:"" },
      { statusLines:["0/0","0 Ov"], teamA:"Zimbabwe U19", teamB:"Scotland U19", suspended:true },
      { statusType:"time", statusText:"Today at 7:00 PM", teamA:"Mumbai Indians W", teamB:"Up Warriorz W", o1a:"1.58", o1aC:"1,204", o1b:"1.59", o1bC:"229", oxa:"-", oxaC:"", oxb:"-", oxbC:"", o2a:"2.68", o2aC:"136", o2b:"2.7", o2bC:"11" },
      { statusType:"time", statusText:"Today at 8:30 PM", teamA:"Pretoria Capitals", teamB:"Paarl Royals", o1a:"1.78", o1aC:"159", o1b:"1.8", o1bC:"77", oxa:"-", oxaC:"", oxb:"-", oxbC:"", o2a:"2.24", o2aC:"62", o2b:"2.28", o2bC:"10" },
      { statusType:"live", teamA:"Karnataka", teamB:"Vidarbha", o1a:"2.35", o1aC:"", o1b:"-", o1bC:"", oxa:"-", oxaC:"", oxb:"-", oxbC:"", o2a:"1.57", o2aC:"", o2b:"-", o2bC:"" },
      { statusType:"live", teamA:"Yalla Shabab Giants", teamB:"Oman Development ...", o1a:"1.16", o1aC:"", o1b:"-", o1bC:"", oxa:"-", oxaC:"", oxb:"-", oxbC:"", o2a:"4.4", o2aC:"", o2b:"-", o2bC:"" },
      { statusType:"live", teamA:"Trinbago Knight Ride...", teamB:"Antigua And Barbuda...", o1a:"1.45", o1aC:"", o1b:"-", o1bC:"", oxa:"-", oxaC:"", oxb:"-", oxbC:"", o2a:"2.75", o2aC:"", o2b:"-", o2bC:"" }
    ],
    football: [
      { statusType:"live", league:"US League", match:"Ajmal FC vs Jagaal FC", o1:"6.25", ox:"3.75", o2:"1.52" },
      { statusType:"live", league:"Howrah Hoogly", match:"Ayeyawady FC", o1:"7.25", ox:"1.18", o2:"10" },
      { statusType:"time", statusText:"Today 67'", league:"SSC Napoli SRL", match:"Parma Calcio 1913 SRL", o1:"1.09", ox:"7.75", o2:"34" }
    ],
    tennis: [
      { statusType:"live", league:"ATP", match:"Mihailovic vs Pilipovic", o1:"1.35", ox:"-", o2:"3.1" },
      { statusType:"live", league:"Challenger", match:"Hamad vs Jakub", o1:"4.1", ox:"-", o2:"1.31" }
    ],
  },
  upcoming: {
    cricket: [
      { statusType:"time", statusText:"Tomorrow 1:15 PM", teamA:"Sydney Sixers", teamB:"Sydney Thunder", o1a:"1.49", o1aC:"3,309", o1b:"1.5", o1bC:"4,065", oxa:"-", oxaC:"", oxb:"-", oxbC:"", o2a:"3", o2aC:"2,033", o2b:"3.05", o2bC:"1,617" },
      { statusType:"time", statusText:"Tomorrow 1:00 PM", teamA:"Dhaka Capitals", teamB:"Rangpur Riders", o1a:"2.48", o1aC:"4", o1b:"2.52", o1bC:"2", oxa:"-", oxaC:"", oxb:"-", oxbC:"", o2a:"1.66", o2aC:"8", o2b:"1.68", o2bC:"2" },
      { statusType:"time", statusText:"Tomorrow 7:00 PM", teamA:"Royal Challengers Be...", teamB:"Gujarat Giants W", o1a:"1.75", o1aC:"14", o1b:"2.02", o1bC:"10", oxa:"-", oxaC:"", oxb:"-", oxbC:"", o2a:"1.99", o2aC:"10", o2b:"2.34", o2bC:"12" },
      { statusType:"time", statusText:"Tomorrow 8:30 PM", teamA:"MI Cape Town", teamB:"Sunrisers Eastern Cape", o1a:"1.92", o1aC:"1", o1b:"2.1", o1bC:"2", oxa:"-", oxaC:"", oxb:"-", oxbC:"", o2a:"1.91", o2aC:"6", o2b:"2.1", o2bC:"2" },
      { statusType:"time", statusText:"18-01-2026 10:00 PM", teamA:"India", teamB:"New Zealand", o1a:"1.32", o1aC:"2,032", o1b:"1.33", o1bC:"1,946", oxa:"-", oxaC:"", oxb:"-", oxbC:"", o2a:"4", o2aC:"1,486", o2b:"4.2", o2bC:"639" },
      { statusType:"time", statusText:"Tomorrow 9:55 AM", teamA:"Central Stags", teamB:"Auckland Aces", o1a:"2.24", o1aC:"2", o1b:"2.52", o1bC:"2", oxa:"-", oxaC:"", oxb:"-", oxbC:"", o2a:"1.66", o2aC:"1", o2b:"1.68", o2bC:"1" },
      { statusType:"time", statusText:"Tomorrow 6:10 AM", teamA:"Central Hinds W", teamB:"Auckland Hearts W", o1a:"2.36", o1aC:"13", o1b:"2.62", o1bC:"13", oxa:"-", oxaC:"", oxb:"-", oxbC:"", o2a:"1.62", o2aC:"6", o2b:"1.73", o2bC:"7" },
      { statusType:"time", statusText:"19-01-2026 7:30 AM", teamA:"Afghanistan", teamB:"West Indies", o1a:"1.5", o1aC:"", o1b:"1.95", o1bC:"", oxa:"-", oxaC:"", oxb:"-", oxbC:"", o2a:"2.06", o2aC:"3", o2b:"3", o2bC:"3" },
      { statusType:"time", statusText:"Tomorrow 12:30 PM", teamA:"Pakistan U19", teamB:"England U19", o1a:"1.68", o1aC:"1", o1b:"3.45", o1bC:"2", oxa:"-", oxaC:"", oxb:"-", oxbC:"", o2a:"1.44", o2aC:"2", o2b:"2.5", o2bC:"2" }
    ]
  }
};

function oddBox(v, c, cls){
  const val = (v === "-" || v === "" || v == null) ? "-" : v;
  const count = c == null ? "" : String(c);
  const klass = cls || "odd-box";
  if(val === "-") return `<div class="${klass} empty"><div class="odd-val">-</div></div>`;
  return `<div class="${klass}"><div class="odd-val">${val}</div><div class="odd-count">${count}</div></div>`;
}

function oddPair(aV, aC, aCls, bV, bC, bCls){
  return `<div class="odd-pair">${oddBox(aV, aC, `odd-box ${aCls||"alt"}`)}${oddBox(bV, bC, `odd-box ${bCls||"pink"}`)}</div>`;
}

function statusCell(item){
  if(item.statusType === "live") return `<div class="status live"><span class="dot"></span><span>LIVE</span></div>`;
  if(item.statusType === "time") return `<div class="status time">${item.statusText || ""}</div>`;
  if(Array.isArray(item.statusLines)) return `<div class="status lines">${item.statusLines.map(l=>`<div>${l}</div>`).join("")}</div>`;
  return `<div class="status"></div>`;
}

function marketCell(item){
  if(item.league){
    return `<div class="league">${item.league}</div>`;
  }
  const a = item.teamA || "";
  const b = item.teamB || "";
  return `<div><div class="team">${a}</div><div class="team-sub">${b}</div></div>`;
}

function rowHtmlInplay(item){
  const o1 = item.suspended ? oddBox("-", null, "odd-box alt") : oddPair(item.o1a, item.o1aC, "alt", item.o1b, item.o1bC, "pink");
  const ox = item.suspended ? `<div class="suspended-box">SUSPENDED</div>` : oddPair(item.oxa, item.oxaC, "alt", item.oxb, item.oxbC, "pink");
  const o2 = item.suspended ? oddBox("-", null, "odd-box pink") : oddPair(item.o2a, item.o2aC, "alt", item.o2b, item.o2bC, "pink");
  return `
    <tr>
      <td class="col-status">${statusCell(item)}</td>
      <td class="col-market">${marketCell(item)}</td>
      <td class="text-center">${o1}</td>
      <td class="text-center">${ox}</td>
      <td class="text-center">${o2}</td>
    </tr>
  `;
}

function rowHtmlGeneric(item){
  const o1 = oddBox(item.o1, null, "odd-box alt");
  const ox = oddBox(item.ox, null, "odd-box alt");
  const o2 = oddBox(item.o2, null, "odd-box pink");
  return `
    <tr>
      <td class="col-status">${statusCell(item)}</td>
      <td class="col-market"><div><div class="team">${item.match}</div><div class="market-meta">${item.league}</div></div></td>
      <td class="text-center">${o1}</td>
      <td class="text-center">${ox}</td>
      <td class="text-center">${o2}</td>
    </tr>
  `;
}

// Upcoming events rows: no status column; show paired odds for 1 / X / 2
function rowHtmlUpcoming(item){
  const o1 = oddPair(item.o1a, item.o1aC, "alt", item.o1b, item.o1bC, "pink");
  const ox = oddPair(item.oxa, item.oxaC, "alt", item.oxb, item.oxbC, "pink");
  const o2 = oddPair(item.o2a, item.o2aC, "alt", item.o2b, item.o2bC, "pink");
  const time = item.statusText ? `<span class="timepill">${item.statusText}</span>` : "";
  return `
    <tr>
      <td class="col-market"><div><div class="team">${item.teamA || ""}</div><div class="team-sub">${item.teamB || ""}</div></div>${time}</td>
      <td class="text-center">${o1}</td>
      <td class="text-center">${ox}</td>
      <td class="text-center">${o2}</td>
    </tr>
  `;
}

function renderTables(){
  $("#inplay-cricket-body").html(dummy.inplay.cricket.map(rowHtmlInplay).join(""));
  $("#inplay-football-body").html(dummy.inplay.football.map(rowHtmlGeneric).join(""));
  $("#inplay-tennis-body").html(dummy.inplay.tennis.map(rowHtmlGeneric).join(""));

  $("#upcoming-cricket-body").html(dummy.upcoming.cricket.map(rowHtmlUpcoming).join(""));

  // panes
  $("#pane-cricket-inplay").html(dummy.inplay.cricket.map(rowHtmlInplay).join(""));
  $("#pane-cricket-upcoming").html(dummy.upcoming.cricket.map(rowHtmlUpcoming).join(""));

  $("#pane-football-inplay").html(dummy.inplay.football.map(rowHtmlGeneric).join(""));
  $("#pane-football-upcoming").html(dummy.upcoming.cricket.map(rowHtmlUpcoming).join(""));

  $("#pane-tennis-inplay").html(dummy.inplay.tennis.map(rowHtmlGeneric).join(""));
}

function tickClock(){
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const t = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  $("#clockText").text(t);
}

function initHeroSlider(){
  const $slides = $(".hero-slide");
  if(!$slides.length) return;
  let i = 0;
  $slides.removeClass("active").eq(0).addClass("active");
  setInterval(()=>{
    const next = (i + 1) % $slides.length;
    $slides.eq(i).removeClass("active");
    $slides.eq(next).addClass("active");
    i = next;
  }, 3500);
}

$(function(){
  renderTables();
  tickClock();
  setInterval(tickClock, 1000);
  initHeroSlider();
  const $top = $(".topbar");
  if($top.length){
    const setPad = ()=>{ document.body.style.paddingTop = ($top.outerHeight() || 0) + "px"; };
    setPad();
    $(window).on("resize", setPad);
  }

  // Mobile search toggle
  $(document).on('click', '.search-toggle', function() {
    $('#mobileSearch').collapse('toggle');
  });

  // Close mobile search when clicking outside
  $(document).on('click', function(e) {
    if (!$(e.target).closest('.mobile-search-bar, .search-toggle').length) {
      $('#mobileSearch').collapse('hide');
    }
  });

  // Highlight active link based on current filename
  const path = window.location.pathname;
  const page = path.split("/").pop() || "index.html";

  // Highlight sidebar items
  $(`.sidebar-item[href="${page}"]`).addClass("active");
  
  // Highlight sportsbar items
  $(`.sports-link[href="${page}"]`).addClass("active");
  
  // Highlight mobile menu items
  $(`.pane-link[href="${page}"]`).addClass("active");

  // Mobile menu closing logic
  $(document).on("click", ".pane-link", function(){
    const offcanvasEl = document.getElementById('mobileMenu');
    if(offcanvasEl){
      const inst = bootstrap.Offcanvas.getInstance(offcanvasEl);
      if(inst) inst.hide();
    }
  });


  // Betslip tabs (visual only)
  $(document).on("click", ".betslip-tab", function(){
    $(".betslip-tab").removeClass("active");
    $(this).addClass("active");
  });

// Mobile Inline Betslip Toggle – with disabled check and selected state
$(document).on("click", ".bg-bg_color_backBtnBg, .bg-bg_color_layBtnBg, .bg-bg_cashOutBtnGrd", function() {
  if (window.innerWidth < 1024) {
    // Skip if the button is disabled (has cursor-not-allowed class)
    if ($(this).hasClass('cursor-not-allowed')) return;

    const $clickedButton = $(this);
    
    // Determine the container to insert the betslip after
    let $eventContainer;
    const $oddsSpan = $clickedButton.closest('span.col-span-6'); // For index.html style
    if ($oddsSpan.length) {
      $eventContainer = $oddsSpan;
    } else {
      $eventContainer = $clickedButton.closest("div[title]"); // For horse-racing style
    }
    
    if (!$eventContainer.length) return;

    // Remove 'selected' class from any previously selected odd button
    $(".bg-bg_color_backBtnBg.selected, .bg-bg_color_layBtnBg.selected").removeClass("selected");

    // If another betslip is open, close it first
    if ($(".inline-betslip-container").length) {
      $(".inline-betslip-container").remove();
      $("body").removeClass("betslip-open");
    }

    // Determine which betslip container to clone
    let $sourceContainer = $("#betslipContent");
    if (!$sourceContainer.length) {
      $sourceContainer = $("#betslipContainer");
    }

    if (!$sourceContainer.length) return; // No betslip found

    // Create new container and insert AFTER the event container
    const $container = $('<div class="inline-betslip-container"></div>');
    const $betslipClone = $sourceContainer.children().first().clone(true, true); // deep clone with events
    $container.append($betslipClone);
    $eventContainer.after($container);
    $("body").addClass("betslip-open");

    // Add 'selected' class to the clicked button
    $clickedButton.addClass("selected");

    // Scroll the new betslip into view smoothly
    $container[0].scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // When this betslip is closed (via Cancel Bet), remove the selected class
    $container.find(".text-text_color_betSlipCancelBtnColor").on("click", function() {
      $clickedButton.removeClass("selected");
    });
  }
});

  // Close Inline Betslip on Cancel Bet
  $(document).on("click", ".inline-betslip-container .text-text_color_betSlipCancelBtnColor", function() {
    $(this).closest(".inline-betslip-container").remove();
    $("body").removeClass("betslip-open");
  });

  $(document).on("click", ".tab", function(e){
    e.preventDefault();
    const $head = $(this).closest(".section-head");
    $head.find(".tab").removeClass("active");
    $(this).addClass("active");
    const cat = $(this).data("cat");
    const target = $(this).data("target");
    if(cat && target) renderGallery(target, cat);
  });

  $(document).on("input", "#signupModal .auth-input input[type='tel']", function(){
    const v = $(this).val() || "";
    const len = v.replace(/\D/g, "").length;
    $("#signupModal .auth-counter").text(len + "/10");
  });

  $(document).on("click", ".auth-tab", function(){
    const mode = $(this).data("mode");
    if(!mode) return;
    const panel = $(this).closest(".auth-panel");
    panel.attr("data-mode", mode);
    $(this).siblings(".auth-tab").removeClass("active");
    $(this).addClass("active");
  });

  $(document).on("click", "[data-auth-link='to-login']", function(e){
    e.preventDefault();
    const signupEl = document.getElementById("signupModal");
    const loginEl = document.getElementById("loginModal");
    if(signupEl){
      const s = bootstrap.Modal.getInstance(signupEl);
      if(s) s.hide();
    }
    if(loginEl){
      const l = bootstrap.Modal.getOrCreateInstance(loginEl);
      l.show();
    }
  });

  $(document).on("click", "[data-auth-link='to-signup']", function(e){
    e.preventDefault();
    const loginEl = document.getElementById("loginModal");
    const signupEl = document.getElementById("signupModal");
    if(loginEl){
      const l = bootstrap.Modal.getInstance(loginEl);
      if(l) l.hide();
    }
    if(signupEl){
      const s = bootstrap.Modal.getOrCreateInstance(signupEl);
      s.show();
    }
  });

  $(document).on("click", ".auth-eye", function(){
    const input = $(this).siblings("input[type='password'], input[type='text']").first();
    if(!input.length) return;
    const type = input.attr("type") === "password" ? "text" : "password";
    input.attr("type", type);
    $(this).toggleClass("bi-eye bi-eye-slash");
  });
});

const loginGateCats = new Set(["gameshow","liveroulette","lottery","scratch","money","crash","indiancards"]);

const galleryData = {
  originals: [
    "assets/images/TeenPattiT20.jfif",
    "assets/images/color_game.avif",
    "assets/images/7UPDOWN.jfif",
    "assets/images/MINES.avif",
    "assets/images/Aviator.jfif",
    "assets/images/crash.avif",
    "assets/images/crash.avif",
    "assets/images/cointoss.avif",
    "assets/images/limbo.avif",
    "assets/images/slotgame.avif",
    "assets/images/rockpapersiccor.jfif",
    "assets/images/Towerlegend.avif",
    "assets/images/Classicdice.avif",
    "assets/images/Fortunewheel.avif"
  ],
  gameshow: [
    "assets/images/Livespins.webp",
    "assets/images/Lightingstorm.webp",
    "assets/images/Crazytime.webp",
    "assets/images/cashforcrash.webp",
    "assets/images/blitz.webp",
    "assets/images/crazycoinflip.webp"
  ],
  liveroulette: [
    "assets/images/autoroulete.webp",
    "assets/images/instantroulette.webp",
    "assets/images/lightingroulette.webp",
    "assets/images/immersiveroulette.webp",
    "assets/images/speedroulette.webp",
    "assets/images/americanroulette.webp"
  ],
  lottery: [
    "assets/images/Firstperson.webp",
    "assets/images/keno.webp",
    "assets/images/keno1.webp",
    "assets/images/colorgame.webp",
    "assets/images/cai shein bingo.webp",
    "assets/images/gold roster.webp"
  ],
  scratch: [
    "assets/images/scrathy big.webp",
    "assets/images/queen treasure.webp",
    "assets/images/happy scratch.webp",
    "assets/images/dreamcar.webp",
    "assets/images/dreamcar2.webp",
    "assets/images/rubyrush.webp"
  ],
  money: [
    "assets/images/Firstperson.webp",
    "assets/images/imperial.webp",
    "assets/images/blackbeards.webp",
    "assets/images/lucky mcgee.webp",
    "assets/images/mad joker.webp",
    "assets/images/the magnigicent.webp",
    "assets/images/joker & theif.webp",
    "assets/images/wheel.webp"
  ],
  crash: [
    "assets/images/Aviator.jfif",
    "assets/images/ballon.png",
    "assets/images/zeppelin.webp",
    "assets/images/spaceman.webp",
    "assets/images/cricketx.webp",
    "assets/images/pilot.webp",
    "assets/images/limbo.avif"
  ]
};

const sliderState = {};

function renderGallery(targetId, cat){
  const imgs = galleryData[cat] || [];
  const gated = loginGateCats.has(cat);
  const html = imgs.map(src => gated ? `<div class="game-tile" data-gated="1"><img src="${src}" alt=""></div>` : `<div class="game-tile"><img src="${src}" alt=""></div>`).join("");
  const $track = $("#" + targetId);
  $track.html(html);
  // Reset position first, then measure after layout so "1 click = 1 tile" stays accurate
  $track.css("transform", "translateX(0px)");
  requestAnimationFrame(()=>{
    const step = calcStep($track);
    sliderState[targetId] = { index: 0, step, cat };
  });
}

function calcStep($track){
  const $kids = $track.children();
  if($kids.length === 0) return 0;
  if($kids.length === 1) return Math.round($kids.eq(0).outerWidth(true));
  const left1 = $kids.eq(0).position().left;
  const left2 = $kids.eq(1).position().left;
  const step = Math.round(left2 - left1);
  return step > 0 ? step : Math.round($kids.eq(0).outerWidth(true));
}

function slideByOne(targetId, dir){
  const $track = $("#" + targetId);
  const step = sliderState[targetId]?.step || calcStep($track);
  const count = $track.children().length;
  if(!step || !count) return;
  const contW = Math.round($track.closest(".card-row").innerWidth());
  const total = Math.round($track.get(0)?.scrollWidth || 0); // full track width
  const maxOffset = Math.max(0, total - contW);
  const maxIndex = Math.max(0, Math.floor(maxOffset / step));
  let idx = sliderState[targetId]?.index ?? 0;
  idx = idx + dir;
  if(idx < 0) idx = 0;
  if(idx > maxIndex) idx = maxIndex;
  sliderState[targetId] = { ...(sliderState[targetId] || {}), index: idx, step };
  $track.css("transform", `translateX(${-idx * step}px)`);
}

$(function(){
  renderGallery("cards-originals", "originals");
  renderGallery("cards-secondary", "scratch");
  renderProviders();
  renderIndianCards();
});

$(document).on("click", ".btn-prev, .btn-next", function(){
  const target = $(this).data("target");
  const dir = $(this).hasClass("btn-next") ? 1 : -1;
  if(target) slideByOne(target, dir);
});

$(document).on("click", ".card-track .game-tile", function(){
  const trackId = $(this).closest(".card-track").attr("id");
  const cat = sliderState[trackId]?.cat;
  if(cat && loginGateCats.has(cat)){
    const $tile = $(this);
    if(!$tile.find(".tile-overlay").length){
      $tile.addClass("blurred");
      $tile.append('<div class="tile-overlay"><div class="overlay-badge" role="button" aria-label="Login to play">Login</div></div>');
    }
  }
});

// Click on overlay or badge to open login form
$(document).on("click", ".tile-overlay, .overlay-badge", function(e){
  e.stopPropagation();
  const loginEl = document.getElementById("loginModal");
  if(loginEl){
    const inst = bootstrap.Modal.getOrCreateInstance(loginEl);
    inst.show();
  }
});

$(document).on("click", ".casino-card, .crash-card", function(){
  const loginEl = document.getElementById("loginModal");
  if(loginEl){
    const inst = bootstrap.Modal.getOrCreateInstance(loginEl);
    inst.show();
  }
});

$(function(){
  const loginEl = document.getElementById("loginModal");
  if(loginEl){
    loginEl.addEventListener("hidden.bs.modal", function(){
      $(".card-track .game-tile .tile-overlay").remove();
      $(".card-track .game-tile.blurred").removeClass("blurred");
    });
  }
});

// Keep "one card per click" behavior consistent on responsive resizes
$(window).on("resize", function(){
  Object.keys(sliderState).forEach((targetId)=>{
    const $track = $("#" + targetId);
    if(!$track.length) return;
    const step = calcStep($track);
    const idx = sliderState[targetId]?.index ?? 0;
    sliderState[targetId] = { ...(sliderState[targetId] || {}), index: idx, step };
    $track.css("transform", `translateX(${-idx * step}px)`);
  });
});

// Providers slider
const providersData = [
  { name:"AURA", svg:"assets/images/Aura.svg" },
  { name:"NETENT", svg:"assets/images/evolution.svg" },
  { name:"Ezugi", svg:"assets/images/red tiger.svg" },
  { name:"Charismatic", svg:"assets/images/netnet.svg" },
  { name:"Evolution", svg:"assets/images/smartoft.svg" },
  { name:"SmartSoft", svg:"assets/images/spribe.svg" },
  { name:"Play&Go", svg:"assets/images/ezugi.svg" },
  { name:"Habanero", svg:"assets/images/playnGo.svg" },
  { name:"RED TIGER", svg:"assets/images/betsolution.svg" },
  { name:"SPRIBE", svg:"assets/images/charmstic.svg" },
  { name:"betsolutions", svg:"assets/images/hanbenreo.svg" },
  { name:"QUICKSPIN", svg:"assets/images/gamzix.svg" },
  { name:"QUICKSPIN", svg:"assets/images/yggdrasil.svg" },
  { name:"QUICKSPIN", svg:"assets/images/northenlights.svg" },
  { name:"QUICKSPIN", svg:"assets/images/theplayer.svg" },
  { name:"QUICKSPIN", svg:"assets/images/reflex.svg" },
  { name:"QUICKSPIN", svg:"assets/images/reelplay.svg" },
  { name:"QUICKSPIN", svg:"assets/images/petersons.svg" },
  { name:"QUICKSPIN", svg:"assets/images/bangbang.svg" },
  { name:"QUICKSPIN", svg:"assets/images/hotrise.svg" }
];

function renderProviders(){
  const cols = [];
  for(let i=0; i<providersData.length; i+=3){
    const chunk = providersData.slice(i, i+3);
    const inner = chunk.map(p => `<div class="provider-card"><div class="provider-logo"><img src="${p.svg}" alt="${p.name}"></div></div>`).join("");
    cols.push(`<div class="provider-column">${inner}</div>`);
  }
  const html = cols.join("");
  const $track = $("#providers-track");
  if(!$track.length) return;
  $track.html(html);
  $track.css("transform", "translateX(0px)");
  requestAnimationFrame(()=>{
    const step = calcStep($track);
    sliderState["providers-track"] = { index: 0, step, cat: "providers" };
  });
}

// Indian Card Games slider (3 tiles per column), gated for login overlay on click
const indianCardsData = [
  { img:"assets/images/teenpattioneday.avif", label:"TEEN PATTI ONE DAY"},
  { img:"assets/images/2cardteenpatti.avif", label:"HIGH LOW" },
  { img:"assets/images/teenpatti20.avif", label:"7 UP DOWN" },
  { img:"assets/images/highlow.avif", label:"2 CARD TEENPATTI" },
  { img:"assets/images/dragontiger.avif", label:"DRAGON TIGER" },
  { img:"assets/images/teenpattitest.avif", label:"QUEEN RACE" },
  { img:"assets/images/7updown.avif", label:"TEENPATTI T20" },
  { img:"assets/images/queenrace.avif", label:"TEENPATTI TEST" },
  { img:"assets/images/roultette.avif", label:"ROULETTE" },
  { img:"assets/images/trio.avif", label:"LIMBO" },
  { img:"assets/images/poker2020.avif", label:"COIN TOSS" },
  { img:"assets/images/muflis.avif", label:"MINES" },
  { img:"assets/images/baccarat.avif", label:"MINES" },
  { img:"assets/images/bollywoodcasino.avif", label:"MINES" },
  { img:"assets/images/matka.avif", label:"MINES" },
  { img:"assets/images/poker.avif", label:"MINES" },
  { img:"assets/images/32cardgames.avif", label:"MINES" },
  { img:"assets/images/sicbo.avif", label:"MINES" },
  { img:"assets/images/andarbahar.avif", label:"MINES" },
  { img:"assets/images/amarakbaranthony.avif", label:"MINES" },
  { img:"assets/images/superover.avif", label:"MINES" }
];

function renderIndianCards(){
  const cols = [];
  for(let i=0; i<indianCardsData.length; i+=3){
    const chunk = indianCardsData.slice(i, i+3);
    const inner = chunk.map(c => `<div class="ic-card game-tile" data-gated="1"><img src="${c.img}" alt=""></div>`).join("");
    cols.push(`<div class="ic-column">${inner}</div>`);
  }
  const html = cols.join("");
  const $track = $("#cards-indian");
  if(!$track.length) return;
  $track.html(html);
  $track.css("transform", "translateX(0px)");
  requestAnimationFrame(()=>{
    const step = calcStep($track);
    sliderState["cards-indian"] = { index: 0, step, cat: "indiancards" };
  });
}
  window.addEventListener('DOMContentLoaded', function() {
  let filtered = false;
  const bblLi = Array.from(document.querySelectorAll('li')).find(li => li.textContent.includes('Twenty20 Big Bash'));
  const prevLi = Array.from(document.querySelectorAll('li')).find(li => li.textContent.includes('Previous'));
  const inPlayDiv = document.querySelector('div[title="In Play"]');
  const upcomingDiv = document.querySelector('div[title="Upcoming Events"]');
  const allEventDivs = upcomingDiv ? upcomingDiv.querySelectorAll('div[title]') : [];
  const inPlayEventDivs = inPlayDiv ? inPlayDiv.querySelectorAll('div[title]') : [];

  function showAll() {
    if (inPlayDiv) inPlayDiv.style.display = '';
    allEventDivs.forEach(div => div.style.display = '');
    inPlayEventDivs.forEach(div => div.style.display = '');
    filtered = false;
  }

  function filterToBBL() {
    const bblEvents = ['Sydney Sixers v Sydney Thunder', 'Adelaide Strikers v Melbourne Renegades', 'Perth Scorchers v Melbourne Stars'];
    allEventDivs.forEach(div => {
      if (bblEvents.includes(div.getAttribute('title'))) {
        div.style.display = '';
      } else {
        div.style.display = 'none';
      }
    });
    inPlayEventDivs.forEach(div => {
      if (bblEvents.includes(div.getAttribute('title'))) {
        div.style.display = '';
      } else {
        div.style.display = 'none';
      }
    });
    filtered = true;
  }

  if (bblLi) {
    bblLi.addEventListener('click', function(e) {
      e.preventDefault();
      if (!filtered) {
        filterToBBL();
      }
    });
  }

  if (prevLi) {
    prevLi.addEventListener('click', function(e) {
      e.preventDefault();
      if (filtered) {
        showAll();
      } else {
        window.location.href = 'index.html';
      }
    });
  }
});
 // Validation: enforce only Indian 10-digit mobile numbers for login
    (function(){
      const mobile = document.getElementById('loginMobile');
      const signBtn = document.querySelector('#loginLayout .auth-btn-primary');
      const googleBtn = document.querySelector('.auth-google');

      function isValidIndianNumber(v){
        return /^[6-9]\d{9}$/.test(v);
      }

      if(mobile){
        mobile.addEventListener('input', (e)=>{
          // strip non-digits
          const cleaned = e.target.value.replace(/\D+/g,'').slice(0,10);
          if (cleaned !== e.target.value) e.target.value = cleaned;
        });

        // prevent formless submit: validate on click
        if(signBtn){
          signBtn.addEventListener('click', ()=>{
            const panel = document.querySelector('#loginModal .auth-panel');
            const mode = panel ? panel.getAttribute('data-mode') : 'mobile';
            if(mode === 'userid'){
              const useridInput = document.querySelector('#loginLayout .auth-mode-userid input[type="text"]');
              const passwordInput = document.querySelector('#loginLayout input[type="password"]');
              const userid = useridInput ? useridInput.value.trim() : '';
              const password = passwordInput ? passwordInput.value.trim() : '';
              if(userid === 'ahmad' && password === 'ahmad@123'){
                // Demo login success, redirect to After Login.html
                window.location.href = 'After Login.html';
                return;
              } else {
                alert('Invalid credentials. Use demo: User ID: ahmad, Password: ahmad@123');
                return;
              }
            } else {
              // Mobile mode
              const val = (mobile.value || '').trim();
              // only validate if there is some number entered
              if(val.length>0 && !isValidIndianNumber(val)){
                alert('Please enter a valid 10-digit Indian mobile number starting with 6-9.');
                mobile.focus();
                return;
              }
              // TODO: proceed with real authentication (server-side)
              console.log('Login attempt with mobile:', val ? '+91'+val : '(no mobile)');
              // For demo: close the modal if using Bootstrap modal
              try{ var modalEl = document.getElementById('loginModal'); var modal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl); modal.hide(); }catch(e){}
            }
          });
        }
      }

      // Google Register/Sign-in button: requires configuration of CLIENT_ID
      const GOOGLE_CLIENT_ID = 'REPLACE_WITH_YOUR_CLIENT_ID';
      if(googleBtn){
        googleBtn.addEventListener('click', ()=>{
          if(!GOOGLE_CLIENT_ID || GOOGLE_CLIENT_ID==='REPLACE_WITH_YOUR_CLIENT_ID'){
            alert('Google Sign-In is not configured. Set the GOOGLE_CLIENT_ID variable in the site script to enable this.');
            return;
          }
          const redirectUri = window.location.origin + '/oauth2callback.html';
          const scope = encodeURIComponent('openid email profile');
          const oauthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${encodeURIComponent(GOOGLE_CLIENT_ID)}&response_type=token&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${scope}&prompt=select_account`;
          window.open(oauthUrl, 'google_oauth', 'width=500,height=600');
        });
      }
    })();
        // Forgot Password toggle
    (function(){
      const forgotLink = document.querySelector('#loginModal a[href="#"][class*="text-warning"]');
      const backLink = document.querySelector('#forgotPasswordLayout a[data-auth-link="to-login"]');
      const loginLayout = document.getElementById('loginLayout');
      const forgotLayout = document.getElementById('forgotPasswordLayout');

      if(forgotLink && loginLayout && forgotLayout){
        forgotLink.addEventListener('click', function(e){
          e.preventDefault();
          loginLayout.classList.add('hidden');
          forgotLayout.classList.remove('hidden');
        });
      }

      if(backLink && loginLayout && forgotLayout){
        backLink.addEventListener('click', function(e){
          e.preventDefault();
          forgotLayout.classList.add('hidden');
          loginLayout.classList.remove('hidden');
        });
      }
    })();
        // Auth tab switching for login and forgot password
    (function(){
      function setupTabs(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        const tabs = modal.querySelectorAll('.auth-tab');
        const panel = modal.querySelector('.auth-panel');
        if (!panel) return;

        tabs.forEach(tab => {
          tab.addEventListener('click', function() {
            const mode = this.getAttribute('data-mode');
            if (mode) {
              panel.setAttribute('data-mode', mode);
              tabs.forEach(t => t.classList.remove('active'));
              this.classList.add('active');
            }
          });
        });
      }

      setupTabs('loginModal');
      setupTabs('forgotPasswordLayout'); // assuming it's inside loginModal, but since it's auth-layout, wait
      // Actually, forgotPasswordLayout is inside loginModal, so setupTabs('loginModal') will handle both if tabs are in the layouts.
      // But since layouts are switched, perhaps call setupTabs on the modal.
      // Wait, better to call it on the document or something.
      // Since the tabs are in the layouts, and layouts are siblings, but when hidden, perhaps it's fine.
      // To be safe, let's call setupTabs after toggle or just once.
      // Since the tabs are in the auth-panel, and panel is in layout, and layout is in modal.
      // Perhaps modify to setupTabs for each layout.
      // But for simplicity, since loginModal contains both layouts, and tabs are in each panel, but when forgot is shown, login is hidden, so tabs in login won't be clicked.
      // So, I can call setupTabs('loginModal'); and it will set up for both, as querySelectorAll will find all.
      // Yes.
    })();
        // Language Modal Confirm Handler
    document.addEventListener('DOMContentLoaded', function() {
      const confirmBtn = document.getElementById('confirmLanguage');
      const languageOptions = document.querySelectorAll('.language-item');

      // Handle selection
      languageOptions.forEach(option => {
        option.addEventListener('click', function() {
          languageOptions.forEach(opt => opt.classList.remove('selected'));
          this.classList.add('selected');
        });
      });

      if (confirmBtn) {
        confirmBtn.addEventListener('click', function() {
          const selectedOption = document.querySelector('.language-item.selected');
          if (selectedOption) {
            const lang = selectedOption.getAttribute('data-lang');
            // Use Google Translate to change language
            if (window.google && window.google.translate) {
              const select = document.querySelector('.goog-te-combo');
              if (select) {
                select.value = lang;
                select.dispatchEvent(new Event('change'));
              }
            }
            // Close the modal
            const modalEl = document.getElementById('languageModal');
            if (modalEl && typeof bootstrap !== 'undefined') {
              const modal = bootstrap.Modal.getInstance(modalEl);
              if (modal) modal.hide();
            }
          }
        });
      }
    });
    
    // Privacy Policy Toggle
    $(document).on("click", "[data-privacy-open='true']", function(e){
      e.preventDefault();
      const popupContainer = document.getElementById("PopUpMainContainer");
      if(popupContainer){
        popupContainer.style.display = "flex";
      }
    });
    
    // Close Privacy Policy Popup
    $(document).on("click", "#PopUpMainContainer .cursor-pointer", function(e){
      const popupContainer = document.getElementById("PopUpMainContainer");
      if(popupContainer){
        popupContainer.style.display = "none";
      }
    });
    
    // Also close when clicking on backdrop
    $(document).on("click", "#PopUpMainContainer", function(e){
      if(e.target === this){
        const popupContainer = document.getElementById("PopUpMainContainer");
        if(popupContainer){
          popupContainer.style.display = "none";
        }
      }
    });
// Account Sidebar functionality
  document.addEventListener('DOMContentLoaded', function() {
    const accountButton = document.getElementById('accountButton');
    const mobileBalanceButton = document.getElementById('mobileBalanceButton');
    const sidebarContainer = document.getElementById('accountSidebarContainer');
    const closeButton = sidebarContainer ? sidebarContainer.querySelector('button') : null;
    
    // Function to show sidebar
    function showSidebar() {
      if (sidebarContainer) {
        sidebarContainer.classList.remove('hidden');
        sidebarContainer.classList.add('block');
      }
    }
    
    // Function to hide sidebar
    function hideSidebar() {
      if (sidebarContainer) {
        sidebarContainer.classList.remove('block');
        sidebarContainer.classList.add('hidden');
      }
    }
    
    // Show sidebar when Account button is clicked (desktop)
    if (accountButton && sidebarContainer) {
      accountButton.addEventListener('click', function(e) {
        e.preventDefault();
        showSidebar();
      });
    }
    
    // Show sidebar when mobile Balance button is clicked
    if (mobileBalanceButton && sidebarContainer) {
      mobileBalanceButton.addEventListener('click', function(e) {
        e.preventDefault();
        showSidebar();
      });
    }
    
    // Hide sidebar when close button is clicked
    if (closeButton && sidebarContainer) {
      closeButton.addEventListener('click', function() {
        hideSidebar();
      });
    }
    
    // Hide sidebar when clicking outside (on the backdrop)
    if (sidebarContainer) {
      sidebarContainer.addEventListener('click', function(e) {
        if (e.target === sidebarContainer) {
          hideSidebar();
        }
      });
    }
  });
  // Toggle functionality for Betslip and Open Bets buttons befor login
  document.addEventListener('DOMContentLoaded', function() {
    const betslipBtn = document.getElementById('betslipButton');
    const openBetsBtn = document.getElementById('openBetsButton');
    const betslipContent = document.getElementById('betslipContent');
    const openBetsContent = document.getElementById('openBetsContent');
    
    // Initially show the betslip content and hide the open bets content
    betslipContent.style.display = 'block';
    openBetsContent.style.display = 'none';
    
    if (openBetsBtn && betslipContent && openBetsContent) {
      openBetsBtn.addEventListener('click', function(e) {
        e.preventDefault();
        // Show open bets content, hide betslip content
        openBetsContent.style.display = 'block';
        betslipContent.style.display = 'none';
        
        // Update button styles
        openBetsBtn.classList.remove('bg-bg_color_primary', 'text-text_color_primary1');
        openBetsBtn.classList.add('bg-bg_brand_secondary', 'text-text_color_primary2');
        
        if (betslipBtn) {
          betslipBtn.classList.remove('bg-bg_brand_secondary', 'text-text_color_primary2');
          betslipBtn.classList.add('bg-bg_color_primary', 'text-text_color_primary1');
        }
      });
      
      // Add click event to Betslip button
      if (betslipBtn) {
        betslipBtn.addEventListener('click', function(e) {
          e.preventDefault();
          // Show betslip content, hide open bets content
          betslipContent.style.display = 'block';
          openBetsContent.style.display = 'none';
          
          // Update button styles
          betslipBtn.classList.remove('bg-bg_color_primary', 'text-text_color_primary1');
          betslipBtn.classList.add('bg-bg_brand_secondary', 'text-text_color_primary2');
          
          openBetsBtn.classList.remove('bg-bg_brand_secondary', 'text-text_color_primary2');
          openBetsBtn.classList.add('bg-bg_color_primary', 'text-text_color_primary1');
        });
      }
    }
  });
//After login betslip siderbar 
   document.addEventListener('DOMContentLoaded', function() {
        const betslipBtn = document.getElementById('betslipBtn');
        const openBetsBtn = document.getElementById('openBetsBtn');
        const betslipContainer = document.getElementById('betslipContainer');
        const openBetsContainer = document.getElementById('openBetsContainer');

        // Function to show Betslip and hide Open Bets
        function showBetslip() {
            // Update button styles
            betslipBtn.classList.remove('bg-bg_color_primary', 'text-text_color_primary1');
            betslipBtn.classList.add('bg-bg_brand_secondary', 'text-text_color_primary2');
            
            openBetsBtn.classList.remove('bg-bg_brand_secondary', 'text-text_color_primary2');
            openBetsBtn.classList.add('bg-bg_color_primary', 'text-text_color_primary1');
            
            // Show betslip container, hide open bets container
            betslipContainer.classList.remove('hidden');
            openBetsContainer.classList.add('hidden');
        }

        // Function to show Open Bets and hide Betslip
        function showOpenBets() {
            // Update button styles
            openBetsBtn.classList.remove('bg-bg_color_primary', 'text-text_color_primary1');
            openBetsBtn.classList.add('bg-bg_brand_secondary', 'text-text_color_primary2');
            
            betslipBtn.classList.remove('bg-bg_brand_secondary', 'text-text_color_primary2');
            betslipBtn.classList.add('bg-bg_color_primary', 'text-text_color_primary1');
            
            // Hide betslip container, show open bets container
            betslipContainer.classList.add('hidden');
            openBetsContainer.classList.remove('hidden');
        }

        // Add click event listeners
        if (betslipBtn) {
            betslipBtn.addEventListener('click', showBetslip);
        }

        if (openBetsBtn) {
            openBetsBtn.addEventListener('click', showOpenBets);
        }

        // Initialize with Betslip visible
        showBetslip();

        // Add accordion functionality for Unmatched/Matched sections
        const unmatchedSection = document.getElementById('unmatched_0');
        const matchedSection = document.getElementById('matched_1');
        
        if (unmatchedSection) {
            const unmatchedContent = unmatchedSection.nextElementSibling;
            let unmatchedOpen = true;
            
            unmatchedSection.addEventListener('click', function() {
                const icon = this.querySelector('svg');
                if (unmatchedOpen) {
                    unmatchedContent.style.display = 'none';
                    icon.style.transform = 'rotate(0deg)';
                } else {
                    unmatchedContent.style.display = 'block';
                    icon.style.transform = 'rotate(180deg)';
                }
                unmatchedOpen = !unmatchedOpen;
            });
        }
        
        if (matchedSection) {
            const matchedContent = matchedSection.nextElementSibling;
            let matchedOpen = true;
            
            matchedSection.addEventListener('click', function() {
                const icon = this.querySelector('svg');
                if (matchedOpen) {
                    matchedContent.style.display = 'none';
                    icon.style.transform = 'rotate(0deg)';
                } else {
                    matchedContent.style.display = 'block';
                    icon.style.transform = 'rotate(180deg)';
                }
                matchedOpen = !matchedOpen;
            });
        }
    });
    document.addEventListener('DOMContentLoaded', function() {
    const betslipBtn = document.getElementById('betslipBtn');
    const openBetsBtn = document.getElementById('openBetsBtn');
    const betslipContainer = document.getElementById('betslipContainer');
    const openBetsContainer = document.getElementById('openBetsContainer');

    // Available Credit Toggle Functionality
    const creditHeader = document.getElementById('creditHeader');
    const creditContent = document.getElementById('creditContent');
    const creditIcon = document.querySelector('#creditIcon svg');

    if (creditHeader && creditContent) {
        creditHeader.addEventListener('click', function() {
            // Get current height
            const currentHeight = creditContent.style.height;
            
            if (currentHeight === '0px' || currentHeight === '') {
                // Expand
                creditContent.style.height = '120px'; // Adjust this value as needed
                if (creditIcon) {
                    creditIcon.style.transform = 'rotate(0deg)';
                }
                console.log('Expanded'); // For debugging
            } else {
                // Collapse
                creditContent.style.height = '0px';
                if (creditIcon) {
                    creditIcon.style.transform = 'rotate(180deg)';
                }
                console.log('Collapsed'); // For debugging
            }
        });
    } else {
        console.log('Credit elements not found'); // For debugging
    }

    // Function to show Betslip and hide Open Bets
    function showBetslip() {
        betslipBtn.classList.remove('bg-bg_color_primary', 'text-text_color_primary1');
        betslipBtn.classList.add('bg-bg_brand_secondary', 'text-text_color_primary2');
        
        openBetsBtn.classList.remove('bg-bg_brand_secondary', 'text-text_color_primary2');
        openBetsBtn.classList.add('bg-bg_color_primary', 'text-text_color_primary1');
        
        betslipContainer.classList.remove('hidden');
        openBetsContainer.classList.add('hidden');
    }

    // Function to show Open Bets and hide Betslip
    function showOpenBets() {
        openBetsBtn.classList.remove('bg-bg_color_primary', 'text-text_color_primary1');
        openBetsBtn.classList.add('bg-bg_brand_secondary', 'text-text_color_primary2');
        
        betslipBtn.classList.remove('bg-bg_brand_secondary', 'text-text_color_primary2');
        betslipBtn.classList.add('bg-bg_color_primary', 'text-text_color_primary1');
        
        betslipContainer.classList.add('hidden');
        openBetsContainer.classList.remove('hidden');
    }

    // Add click event listeners for betslip/open bets
    if (betslipBtn) {
        betslipBtn.addEventListener('click', showBetslip);
    }

    if (openBetsBtn) {
        openBetsBtn.addEventListener('click', showOpenBets);
    }

    // Initialize with Betslip visible
    showBetslip();

    // Add accordion functionality for Unmatched/Matched sections
    const unmatchedSection = document.getElementById('unmatched_0');
    const matchedSection = document.getElementById('matched_1');
    
    if (unmatchedSection) {
        const unmatchedContent = unmatchedSection.nextElementSibling;
        let unmatchedOpen = true;
        
        unmatchedSection.addEventListener('click', function() {
            const icon = this.querySelector('svg');
            if (unmatchedOpen) {
                unmatchedContent.style.display = 'none';
                icon.style.transform = 'rotate(0deg)';
            } else {
                unmatchedContent.style.display = 'block';
                icon.style.transform = 'rotate(180deg)';
            }
            unmatchedOpen = !unmatchedOpen;
        });
    }
    
    if (matchedSection) {
        const matchedContent = matchedSection.nextElementSibling;
        let matchedOpen = true;
        
        matchedSection.addEventListener('click', function() {
            const icon = this.querySelector('svg');
            if (matchedOpen) {
                matchedContent.style.display = 'none';
                icon.style.transform = 'rotate(0deg)';
            } else {
                matchedContent.style.display = 'block';
                icon.style.transform = 'rotate(180deg)';
            }
            matchedOpen = !matchedOpen;
        });
    }
});
//Live TV Script
 document.addEventListener('DOMContentLoaded', function() {
            const videoContainer = document.getElementById('videoContainer');
            const buttonContainer = document.getElementById('buttonContainer');
            const closeVideoBtn = document.getElementById('closeVideoBtn');
            const watchEnjoyBtn = document.getElementById('watchEnjoyBtn');
            const videoFrame = document.getElementById('videoComponent');

            // Function to close video and show the Watch button
            function closeVideo() {
                // Hide video container
                videoContainer.classList.add('hidden');
                // Show button container
                buttonContainer.classList.remove('hidden');
                
                // Optional: Stop video playback by clearing src
                // This helps save bandwidth when video is hidden
                if (videoFrame) {
                    videoFrame.src = 'about:blank';
                }
            }

            // Function to show video and hide the Watch button
            function showVideo() {
                // Show video container
                videoContainer.classList.remove('hidden');
                // Hide button container
                buttonContainer.classList.add('hidden');
                
                // Optional: Restore video src
                if (videoFrame && videoFrame.src === 'about:blank') {
                    videoFrame.src = './livefootbal tv_files/8417.html';
                }
            }

            // Add click event to close button (X)
            if (closeVideoBtn) {
                closeVideoBtn.addEventListener('click', closeVideo);
            }

            // Add click event to the "Watch And Enjoy Live Action..." button
            if (watchEnjoyBtn) {
                watchEnjoyBtn.addEventListener('click', showVideo);
            }

            // Initialize: Video is visible, button is hidden
            videoContainer.classList.remove('hidden');
            buttonContainer.classList.add('hidden');
        });

 // Get references to buttons and content sections
const bankUpiBtn = document.getElementById('bankUpiBtn');
const cryptoBtn = document.getElementById('cryptoBtn');
const buyCryptoBtn = document.getElementById('buyCryptoBtn');
const bankUpiContent = document.getElementById('bankUpiContent');
const cryptoContent = document.getElementById('cryptoContent');
const buyCryptoContent = document.getElementById('buyCryptoContent');
const slider = document.querySelector('#step-selectMode .absolute');
// Get references to mobile buttons
const mobileBankUpiBtn = document.getElementById('mobileBankUpiBtn');
const mobileCryptoBtn = document.getElementById('mobileCryptoBtn');
const mobileBuyCryptoBtn = document.getElementById('mobileBuyCryptoBtn');

// Function to hide all content
function hideAllContent() {
  bankUpiContent.style.display = 'none';
  cryptoContent.style.display = 'none';
  buyCryptoContent.style.display = 'none';
}

// Function to reset all desktop buttons to inactive state
function resetDesktopButtons() {
  [bankUpiBtn, cryptoBtn, buyCryptoBtn].forEach(btn => {
    if (btn) {
      btn.classList.remove('bg-bg_color_quaternary');
      btn.classList.add('bg-none');
      
      // Reset text color
      const spans = btn.querySelectorAll('span');
      spans.forEach(span => {
        span.classList.remove('text-text_brand_primary');
        span.classList.add('text-text_color_primary1');
      });
    }
  });
}
// Function to reset all mobile buttons to inactive state
function resetMobileButtons() {
  const mobileButtons = [mobileBankUpiBtn, mobileCryptoBtn, mobileBuyCryptoBtn];
  mobileButtons.forEach(btn => {
    if (btn) {
      btn.classList.remove('bg-bg_brand_secondary', 'text-text_color_primary2');
      btn.classList.add('bg-bg_color_primary', 'text-text_color_primary1');
    }
  });
}

// Function to update desktop slider position
function updateSliderPosition(activeButton) {
  if (slider && activeButton) {
    const buttonRect = activeButton.getBoundingClientRect();
    const containerRect = activeButton.parentElement.getBoundingClientRect();
    
    slider.style.width = `${buttonRect.width}px`;
    slider.style.left = `${buttonRect.left - containerRect.left}px`;
  }
}

// Function to show BANK & UPI content
function showBankUpi() {
  hideAllContent();
  bankUpiContent.style.display = 'block';
  
  // Update desktop buttons
  resetDesktopButtons();
  if (bankUpiBtn) {
    bankUpiBtn.classList.remove('bg-none');
    bankUpiBtn.classList.add('bg-bg_color_quaternary');
    
    const spans = bankUpiBtn.querySelectorAll('span');
    spans.forEach(span => {
      span.classList.remove('text-text_color_primary1');
      span.classList.add('text-text_brand_primary');
    });
    
    updateSliderPosition(bankUpiBtn);
  }
  
  // Update mobile buttons
  resetMobileButtons();
  if (mobileBankUpiBtn) {
    mobileBankUpiBtn.classList.remove('bg-bg_color_primary', 'text-text_color_primary1');
    mobileBankUpiBtn.classList.add('bg-bg_brand_secondary', 'text-text_color_primary2');
  }
}

// Function to show Crypto content
function showCrypto() {
  hideAllContent();
  cryptoContent.style.display = 'block';
  
  // Update desktop buttons
  resetDesktopButtons();
  if (cryptoBtn) {
    cryptoBtn.classList.remove('bg-none');
    cryptoBtn.classList.add('bg-bg_color_quaternary');
    
    const spans = cryptoBtn.querySelectorAll('span');
    spans.forEach(span => {
      span.classList.remove('text-text_color_primary1');
      span.classList.add('text-text_brand_primary');
    });
    
    updateSliderPosition(cryptoBtn);
  }
  
  // Update mobile buttons
  resetMobileButtons();
  if (mobileCryptoBtn) {
    mobileCryptoBtn.classList.remove('bg-bg_color_primary', 'text-text_color_primary1');
    mobileCryptoBtn.classList.add('bg-bg_brand_secondary', 'text-text_color_primary2');
  }
}

// Function to show Buy Crypto content
function showBuyCrypto() {
  hideAllContent();
  buyCryptoContent.style.display = 'block';
  
  // Update desktop buttons
  resetDesktopButtons();
  if (buyCryptoBtn) {
    buyCryptoBtn.classList.remove('bg-none');
    buyCryptoBtn.classList.add('bg-bg_color_quaternary');
    
    const spans = buyCryptoBtn.querySelectorAll('span');
    spans.forEach(span => {
      span.classList.remove('text-text_color_primary1');
      span.classList.add('text-text_brand_primary');
    });
    
    updateSliderPosition(buyCryptoBtn);
  }
  
  // Update mobile buttons
  resetMobileButtons();
  if (mobileBuyCryptoBtn) {
    mobileBuyCryptoBtn.classList.remove('bg-bg_color_primary', 'text-text_color_primary1');
    mobileBuyCryptoBtn.classList.add('bg-bg_brand_secondary', 'text-text_color_primary2');
  }
}

// Add event listeners for desktop buttons
if (bankUpiBtn) bankUpiBtn.addEventListener('click', showBankUpi);
if (cryptoBtn) cryptoBtn.addEventListener('click', showCrypto);
if (buyCryptoBtn) buyCryptoBtn.addEventListener('click', showBuyCrypto);

// Add event listeners for mobile buttons
if (mobileBankUpiBtn) mobileBankUpiBtn.addEventListener('click', showBankUpi);
if (mobileCryptoBtn) mobileCryptoBtn.addEventListener('click', showCrypto);
if (mobileBuyCryptoBtn) mobileBuyCryptoBtn.addEventListener('click', showBuyCrypto);

// Initialize with BANK & UPI visible
document.addEventListener('DOMContentLoaded', () => {
  showBankUpi();
});

// Handle window resize to maintain desktop slider position
window.addEventListener('resize', () => {
  if (window.innerWidth >= 1024) { // lg breakpoint
    const activeButton = document.querySelector('#step-selectMode button.bg-bg_color_quaternary');
    if (activeButton) {
      updateSliderPosition(activeButton);
    }
  }
});
// Get references to buttons and content sections
const betslipButton = document.getElementById('betslipButton');
const openBetsButton = document.getElementById('openBetsButton');
const betslipContent = document.getElementById('betslipContent');
const openBetsContent = document.getElementById('openBetsContent');
const loginMessage = document.getElementById('loginMessage');

// Flag to simulate login state (you can change this based on actual login status)
let isLoggedIn = false; // Set to true when user is logged in

// Function to update button styles
function updateButtonStyles(activeButton) {
  // Reset both buttons to default state
  [betslipButton, openBetsButton].forEach(btn => {
    btn.classList.remove('bg-bg_brand_secondary', 'text-text_color_primary2');
    btn.classList.add('bg-bg_color_primary', 'text-text_color_primary1');
  });
  
  // Style the active button
  activeButton.classList.remove('bg-bg_color_primary', 'text-text_color_primary1');
  activeButton.classList.add('bg-bg_brand_secondary', 'text-text_color_primary2');
}

// Function to show Betslip content
function showBetslip() {
  betslipContent.style.display = 'block';
  openBetsContent.style.display = 'none';
  loginMessage.style.display = 'none';
  updateButtonStyles(betslipButton);
}

// Function to show Open Bets content
function showOpenBets() {
  betslipContent.style.display = 'none';
  
  if (isLoggedIn) {
    // If logged in, show open bets content
    openBetsContent.style.display = 'block';
    loginMessage.style.display = 'none';
  } else {
    // If not logged in, show login message
    openBetsContent.style.display = 'none';
    loginMessage.style.display = 'block';
  }
  
  updateButtonStyles(openBetsButton);
}

// Optional: Add toggle functionality for Unmatched/Matched sections
const unmatchedSection = document.getElementById('unmatched_0');
const matchedSection = document.getElementById('matched_1');

if (unmatchedSection) {
  unmatchedSection.addEventListener('click', function() {
    const content = this.nextElementSibling;
    const icon = this.querySelector('svg');
    
    if (content.style.display === 'none') {
      content.style.display = 'block';
      if (icon) icon.style.transform = 'rotate(180deg)';
    } else {
      content.style.display = 'none';
      if (icon) icon.style.transform = 'rotate(0deg)';
    }
  });
}

if (matchedSection) {
  matchedSection.addEventListener('click', function() {
    const content = this.nextElementSibling;
    const icon = this.querySelector('svg');
    
    if (content.style.display === 'none') {
      content.style.display = 'block';
      if (icon) icon.style.transform = 'rotate(180deg)';
    } else {
      content.style.display = 'none';
      if (icon) icon.style.transform = 'rotate(0deg)';
    }
  });
}

// Add event listeners
betslipButton.addEventListener('click', showBetslip);
openBetsButton.addEventListener('click', showOpenBets);

// Initialize with Betslip visible
document.addEventListener('DOMContentLoaded', () => {
  // Set initial button states
  betslipButton.classList.add('bg-bg_brand_secondary', 'text-text_color_primary2');
  openBetsButton.classList.add('bg-bg_color_primary', 'text-text_color_primary1');
  
  // Ensure correct content is shown based on login state
  betslipContent.style.display = 'block';
  openBetsContent.style.display = 'none';
  loginMessage.style.display = 'none';
  
  // Initialize Unmatched/Matched sections as collapsed
  const unmatchedContent = document.querySelector('#unmatched_0 + div');
  const matchedContent = document.querySelector('#matched_1 + div');
  
  if (unmatchedContent) {
    unmatchedContent.style.display = 'none';
  }
  if (matchedContent) {
    matchedContent.style.display = 'none';
  }
});
//withdrawl toggle buttons
// Get references to buttons and content sections
const useNewAccountBtn = document.getElementById('useNewAccountBtn');
const usePreviousAccountBtn = document.getElementById('usePreviousAccountBtn');
const newAccountContent = document.getElementById('newAccountContent');
const previousAccountContent = document.getElementById('previousAccountContent');
const accountSlider = document.getElementById('accountSlider');

// Function to update button styles and slider position
function updateAccountToggle(activeMode) {
  // Reset button text colors
  useNewAccountBtn.classList.remove('text-text_color_primary2');
  useNewAccountBtn.classList.add('text-text_color_tertiary1');
  
  usePreviousAccountBtn.classList.remove('text-text_color_primary2');
  usePreviousAccountBtn.classList.add('text-text_color_tertiary1');
  
  if (activeMode === 'new') {
    // Update slider position for New Account
    if (accountSlider) {
      accountSlider.style.left = '0%';
      accountSlider.style.width = '50%';
    }
    
    // Update button colors
    useNewAccountBtn.classList.remove('text-text_color_tertiary1');
    useNewAccountBtn.classList.add('text-text_color_primary2');
    
    // Show/hide content
    newAccountContent.style.display = 'block';
    previousAccountContent.style.display = 'none';
    
  } else if (activeMode === 'previous') {
    // Update slider position for Previous Account
    if (accountSlider) {
      accountSlider.style.left = '50%';
      accountSlider.style.width = '50%';
    }
    
    // Update button colors
    usePreviousAccountBtn.classList.remove('text-text_color_tertiary1');
    usePreviousAccountBtn.classList.add('text-text_color_primary2');
    
    // Show/hide content
    newAccountContent.style.display = 'none';
    previousAccountContent.style.display = 'block';
  }
}

// Function to show New Account content
function showNewAccount() {
  updateAccountToggle('new');
}

// Function to show Previous Account content
function showPreviousAccount() {
  updateAccountToggle('previous');
}

// Add event listeners
if (useNewAccountBtn) {
  useNewAccountBtn.addEventListener('click', showNewAccount);
}

if (usePreviousAccountBtn) {
  usePreviousAccountBtn.addEventListener('click', showPreviousAccount);
}

// Initialize with New Account visible
document.addEventListener('DOMContentLoaded', () => {
  // Ensure New Account is selected by default
  updateAccountToggle('new');
});

// Handle window resize to maintain slider position
window.addEventListener('resize', () => {
  const activeButton = document.querySelector('#step-selectMode button.text-text_color_primary2');
  if (activeButton) {
    if (activeButton.id === 'useNewAccountBtn') {
      updateAccountToggle('new');
    } else if (activeButton.id === 'usePreviousAccountBtn') {
      updateAccountToggle('previous');
    }
  }
});

// Optional: Add touch event support for mobile
if (useNewAccountBtn) {
  useNewAccountBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    showNewAccount();
  });
}

if (usePreviousAccountBtn) {
  usePreviousAccountBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    showPreviousAccount();
  });
}
//Transaction page toggle buton
document.addEventListener('DOMContentLoaded', () => {

  const depositBtn = document.getElementById('depositBtn');
  const withdrawalBtn = document.getElementById('withdrawalBtn');
  const depositContent = document.getElementById('depositContent');
  const withdrawalContent = document.getElementById('withdrawalContent');
  const slider = document.getElementById('transactionSlider');

  let currentMode = 'deposit';

  function updateTransactionToggle(activeMode) {
    currentMode = activeMode;

    const activeBtn = activeMode === 'deposit' ? depositBtn : withdrawalBtn;

    if (slider && activeBtn) {
      const btnRect = activeBtn.getBoundingClientRect();
      const parentRect = activeBtn.parentElement.getBoundingClientRect();

      slider.style.width = btnRect.width + 'px';
      slider.style.left = (btnRect.left - parentRect.left) + 'px';
    }

    depositContent.style.display = activeMode === 'deposit' ? 'block' : 'none';
    withdrawalContent.style.display = activeMode === 'withdrawal' ? 'block' : 'none';
  }

  depositBtn?.addEventListener('click', () => updateTransactionToggle('deposit'));
  withdrawalBtn?.addEventListener('click', () => updateTransactionToggle('withdrawal'));

  window.addEventListener('resize', () => updateTransactionToggle(currentMode));

  updateTransactionToggle('deposit');

});
//transaction dropdown
// Get references to dropdown elements
const dropdownButton = document.getElementById('dropdownButton');
const dropdownMenu = document.getElementById('dropdownMenu');
const dropdownArrow = document.getElementById('dropdownArrow');
const selectedFilterSpan = document.getElementById('selectedFilter');
const filterOptions = document.querySelectorAll('.filter-option');
const refreshButton = document.getElementById('refreshButton');

// Variable to track dropdown state
let isDropdownOpen = false;

// Function to toggle dropdown
function toggleDropdown() {
  isDropdownOpen = !isDropdownOpen;
  
  if (isDropdownOpen) {
    // Open dropdown
    dropdownMenu.classList.remove('opacity-0', 'scale-y-0', 'h-0', 'overflow-hidden', 'pointer-events-none');
    dropdownMenu.classList.add('opacity-100', 'scale-y-100');
    dropdownMenu.style.height = 'auto';
    
    // Rotate arrow
    dropdownArrow.style.transform = 'rotate(180deg)';
  } else {
    // Close dropdown
    dropdownMenu.classList.add('opacity-0', 'scale-y-0', 'h-0', 'overflow-hidden', 'pointer-events-none');
    dropdownMenu.classList.remove('opacity-100', 'scale-y-100');
    dropdownMenu.style.height = '0';
    
    // Reset arrow rotation
    dropdownArrow.style.transform = 'rotate(0deg)';
  }
}

// Function to close dropdown
function closeDropdown() {
  if (isDropdownOpen) {
    isDropdownOpen = false;
    dropdownMenu.classList.add('opacity-0', 'scale-y-0', 'h-0', 'overflow-hidden', 'pointer-events-none');
    dropdownMenu.classList.remove('opacity-100', 'scale-y-100');
    dropdownMenu.style.height = '0';
    dropdownArrow.style.transform = 'rotate(0deg)';
  }
}

// Function to select filter option
function selectFilter(filterValue, filterText, element) {
  // Update selected filter text
  selectedFilterSpan.textContent = filterText;
  
  // Update active state in dropdown
  filterOptions.forEach(option => {
    option.classList.remove('bg-bg_color_quaternary', 'font-semibold');
  });
  element.classList.add('bg-bg_color_quaternary', 'font-semibold');
  
  // Close dropdown
  closeDropdown();
  
  // Here you can add logic to filter transactions based on the selected filter
  console.log(`Filter selected: ${filterValue}`);
  
  // You can call a function here to filter your transaction cards
  filterTransactions(filterValue);
}

// Function to filter transactions (example implementation)
function filterTransactions(filterValue) {
  const transactionCards = document.querySelectorAll('.max-w-full.min-h-max.h-max.mx-2');
  
  transactionCards.forEach(card => {
    const statusElement = card.querySelector('.absolute.right-0.top-0');
    if (statusElement) {
      const status = statusElement.textContent.trim().toLowerCase();
      
      if (filterValue === 'all') {
        card.style.display = 'block';
      } else if (filterValue === 'complete' && status === 'complete') {
        card.style.display = 'block';
      } else if (filterValue === 'pending' && status === 'pending') {
        card.style.display = 'block';
      } else if (filterValue === 'initiated' && status === 'initiated') {
        card.style.display = 'block';
      } else if (filterValue === 'cancelled' && status === 'cancelled') {
        card.style.display = 'block';
      } else if (filterValue === 'failed' && status === 'failed') {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    }
  });
}

// Function to refresh data (example)
function refreshData() {
  // Add loading state to refresh button
  refreshButton.classList.add('animate-spin');
  
  // Simulate API call or data refresh
  setTimeout(() => {
    refreshButton.classList.remove('animate-spin');
    console.log('Data refreshed');
    
    // Here you can add logic to refresh your transaction data
    // For example, you might want to reset to "All" filter
    const allFilterOption = document.querySelector('[data-filter="all"]');
    if (allFilterOption) {
      selectFilter('all', 'All', allFilterOption);
    }
  }, 1000);
}

// Add click event to dropdown button
if (dropdownButton) {
  dropdownButton.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleDropdown();
  });
}

// Add click events to filter options
filterOptions.forEach(option => {
  option.addEventListener('click', (e) => {
    e.stopPropagation();
    const filterValue = option.getAttribute('data-filter');
    const filterText = option.textContent.trim();
    selectFilter(filterValue, filterText, option);
  });
});

// Add click event to refresh button
if (refreshButton) {
  refreshButton.addEventListener('click', refreshData);
}

// Close dropdown when clicking outside
document.addEventListener('click', (event) => {
  if (!dropdownButton.contains(event.target) && !dropdownMenu.contains(event.target)) {
    closeDropdown();
  }
});

// Handle escape key to close dropdown
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && isDropdownOpen) {
    closeDropdown();
  }
});

// Initialize with "All" selected
document.addEventListener('DOMContentLoaded', () => {
  const allFilterOption = document.querySelector('[data-filter="all"]');
  if (allFilterOption) {
    allFilterOption.classList.add('bg-bg_color_quaternary', 'font-semibold');
  }
});

// Optional: Add touch support for mobile
if (dropdownButton) {
  dropdownButton.addEventListener('touchstart', (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleDropdown();
  });
}

filterOptions.forEach(option => {
  option.addEventListener('touchstart', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const filterValue = option.getAttribute('data-filter');
    const filterText = option.textContent.trim();
    selectFilter(filterValue, filterText, option);
  });
});
//Bonus page toggle button
// Get references to buttons and content sections
const allBonusBtn = document.getElementById('allBonusBtn');
const activeBonusBtn = document.getElementById('activeBonusBtn');
const expiredBonusBtn = document.getElementById('expiredBonusBtn');
const allBonusContent = document.getElementById('allBonusContent');
const activeBonusContent = document.getElementById('activeBonusContent');
const expiredBonusContent = document.getElementById('expiredBonusContent');
const bonusSlider = document.getElementById('bonusSlider');

// Get the span elements inside buttons
const allBonusSpan = allBonusBtn.querySelector('span');
const activeBonusSpan = activeBonusBtn.querySelector('span');
const expiredBonusSpan = expiredBonusBtn.querySelector('span');

// Function to update button styles and slider position
function updateBonusToggle(activeMode) {
  // Reset all button styles
  [allBonusSpan, activeBonusSpan, expiredBonusSpan].forEach(span => {
    span.classList.remove('text-text_color_primary2', 'bg-bg_text_brand_primary');
    span.classList.add('text-text_color_primary1', 'border', 'border-border_color_primary', 'rounded-md');
  });
  
  // Calculate slider width based on button
  let sliderWidth = '84.0469px'; // Default width
  let sliderLeft = '0px';
  
  if (activeMode === 'all') {
    // Update All button style
    allBonusSpan.classList.remove('text-text_color_primary1', 'border', 'border-border_color_primary', 'rounded-md');
    allBonusSpan.classList.add('text-text_color_primary2');
    sliderLeft = '0px';
    
    // Show All content, hide others
    allBonusContent.style.display = 'block';
    activeBonusContent.style.display = 'none';
    expiredBonusContent.style.display = 'none';
    
  } else if (activeMode === 'active') {
    // Update Active button style
    activeBonusSpan.classList.remove('text-text_color_primary1', 'border', 'border-border_color_primary', 'rounded-md');
    activeBonusSpan.classList.add('text-text_color_primary2');
    
    // Calculate slider position (approx based on button positions)
    const allBtnRect = allBonusBtn.getBoundingClientRect();
    const activeBtnRect = activeBonusBtn.getBoundingClientRect();
    const containerRect = allBonusBtn.parentElement.getBoundingClientRect();
    
    sliderLeft = (activeBtnRect.left - containerRect.left) + 'px';
    sliderWidth = activeBtnRect.width + 'px';
    
    // Show Active content, hide others
    allBonusContent.style.display = 'none';
    activeBonusContent.style.display = 'block';
    expiredBonusContent.style.display = 'none';
    
  } else if (activeMode === 'expired') {
    // Update Expired button style
    expiredBonusSpan.classList.remove('text-text_color_primary1', 'border', 'border-border_color_primary', 'rounded-md');
    expiredBonusSpan.classList.add('text-text_color_primary2');
    
    // Calculate slider position
    const allBtnRect = allBonusBtn.getBoundingClientRect();
    const expiredBtnRect = expiredBonusBtn.getBoundingClientRect();
    const containerRect = allBonusBtn.parentElement.getBoundingClientRect();
    
    sliderLeft = (expiredBtnRect.left - containerRect.left) + 'px';
    sliderWidth = expiredBtnRect.width + 'px';
    
    // Show Expired content, hide others
    allBonusContent.style.display = 'none';
    activeBonusContent.style.display = 'none';
    expiredBonusContent.style.display = 'block';
  }
  
  // Update slider position and width
  if (bonusSlider) {
    bonusSlider.style.left = sliderLeft;
    bonusSlider.style.width = sliderWidth;
  }
}

// Function to show All bonuses
function showAllBonuses() {
  updateBonusToggle('all');
}

// Function to show Active bonuses
function showActiveBonuses() {
  updateBonusToggle('active');
}

// Function to show Expired bonuses
function showExpiredBonuses() {
  updateBonusToggle('expired');
}

// Add event listeners
if (allBonusBtn) {
  allBonusBtn.addEventListener('click', showAllBonuses);
}

if (activeBonusBtn) {
  activeBonusBtn.addEventListener('click', showActiveBonuses);
}

if (expiredBonusBtn) {
  expiredBonusBtn.addEventListener('click', showExpiredBonuses);
}

// Initialize with All bonuses visible
document.addEventListener('DOMContentLoaded', () => {
  showAllBonuses();
});

// Handle window resize to maintain slider position
window.addEventListener('resize', () => {
  const activeSpan = document.querySelector('#allBonusBtn span.text-text_color_primary2, #activeBonusBtn span.text-text_color_primary2, #expiredBonusBtn span.text-text_color_primary2');
  if (activeSpan) {
    if (activeSpan === allBonusSpan) {
      updateBonusToggle('all');
    } else if (activeSpan === activeBonusSpan) {
      updateBonusToggle('active');
    } else if (activeSpan === expiredBonusSpan) {
      updateBonusToggle('expired');
    }
  }
});

// Optional: Add touch event support for mobile
if (allBonusBtn) {
  allBonusBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    showAllBonuses();
  });
}

if (activeBonusBtn) {
  activeBonusBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    showActiveBonuses();
  });
}

if (expiredBonusBtn) {
  expiredBonusBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    showExpiredBonuses();
  });
}

// After login Sign Out Handler
document.addEventListener('DOMContentLoaded', function () {
  // Find Sign Out button
  const signOutBtn = document.getElementById('signOutBtn');
  const logoutPopup = document.getElementById('Logout');
  
  if (signOutBtn && logoutPopup) {
    console.log('Logout elements found');
    
    // Show logout popup when Sign Out button is clicked
    signOutBtn.addEventListener('click', function (e) {
      console.log('Sign Out button clicked');
      e.stopPropagation();
      logoutPopup.classList.remove('hidden');
      console.log('Hidden class removed from popup');
    });

    // Close button handler
    const closeBtn = logoutPopup.querySelector('button[aria-label="Close"]');
    if (closeBtn) {
      closeBtn.addEventListener('click', function (e) {
        e.preventDefault();
        logoutPopup.classList.add('hidden');
      });
    }

    // Get all buttons in the popup
    const allButtons = logoutPopup.querySelectorAll('button');
    let yesLogoutBtn = null;
    let stayLoggedInBtn = null;

    // Find buttons by their text content
    allButtons.forEach((btn) => {
      if (btn.textContent.includes('Yes, Logout')) {
        yesLogoutBtn = btn;
      }
      if (btn.textContent.includes('Stay Logged In')) {
        stayLoggedInBtn = btn;
      }
    });

    // Yes, Logout button - perform logout
    if (yesLogoutBtn) {
      yesLogoutBtn.addEventListener('click', function (e) {
        e.preventDefault();
        console.log('Logout confirmed');
        // Perform logout - redirect to index page
        window.location.href = '../index.html';
      });
    }

    // Stay Logged In button - close popup
    if (stayLoggedInBtn) {
      stayLoggedInBtn.addEventListener('click', function (e) {
        e.preventDefault();
        logoutPopup.classList.add('hidden');
      });
    }

    // Close popup when clicking outside
    logoutPopup.addEventListener('click', function (e) {
      if (e.target === logoutPopup) {
        logoutPopup.classList.add('hidden');
      }
    });
  } else {
    console.log('Logout elements not found');
  }
});
//ladder popup
function openLadderPopup(marketName) {
  const modal = document.getElementById('ladder-popup-modal');
  const title = document.getElementById('ladder-title');
  if (modal && title) {
    title.textContent = marketName + ' - Ladder';
    modal.classList.remove('hidden');
    modal.style.display = 'flex';
  }
}

function closeLadderPopup() {
  const modal = document.getElementById('ladder-popup-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.style.display = 'none';
  }
}
//horse racing buttons
(function(){
 const container = document.getElementById('hr-country-buttons');
if(!container) return;
const buttons = container.querySelectorAll('button.hr-btn');
buttons.forEach(btn=>{
btn.addEventListener('click', ()=>{
buttons.forEach(b=>b.classList.remove('active'));
btn.classList.add('active');
});
});
})();
