/**
 * ============================================================
 * OUR 6 MONTH JOURNEY - script.js
 * A romantic pixel-art space adventure game
 * ============================================================
 *    CUSTOMIZATION GUIDE:
 *   🔍 Search "MESSAGE:" to replace any text/dialogue
 *   🔍 Search "PHOTO:"   to swap in your  photos
 *   🔍 Search "EASTER EGG:" to add or tweak hidden stars
 *   🔍 Search "MUSIC:"   to add a background song
 *
 * FILE STRUCTURE:
 *   1. CONFIG     - All customizable content in one place
 *   2. STATE      - Game state management + localStorage
 *   3. STARS BG   - Animated starfield canvas
 *   4. SCREENS    - Screen transition logic
 *   5. MAP        - Galaxy map planet selection
 *   6. GAME       - Planet explorer canvas engine
 *   7. POPUP      - Dialogue / memory popup system
 *   8. SECRET     - Secret planet reveal + love letter
 *   9. MUSIC      - Audio hooks
 *  10. INIT       - Bootstrap on page load
 * ============================================================
 */

// ════════════════════════════════════════════════════════════
// 1. CONFIG - Edit everything here! ✏️
// ════════════════════════════════════════════════════════════
const CONFIG = {

  // ─── COUPLE DETAILS ───────────────────────────────────────
  // MESSAGE: 
  player1Name: "You",
  player2Name: "Me",
  monthsCount: 6,

  // ─── LOVE LETTER ─────────────────────────────────────────
  // MESSAGE.
  loveLetter: `My dearest,

Six months ago, the universe quietly rearranged itself,
and somehow you walked into my world.

I didn't know that someone could make ordinary days feel
like the most extraordinary adventures. But you do,
every single day.

You make me laugh until my cheeks hurt.
You make me feel safe when the world feels big.
You make every small moment mean something beautiful.

Thank you for being my favourite person,
my best friend, and my greatest adventure.

Here's to six months, and to every star
we haven't discovered yet. 🌟

With all my love,
Boobie 💖`,

  // ─── PLANETS ─────────────────────────────────────────────
  planets: {

    // ── PLANET 1: First Meeting ──────────────────────────
    1: {
      name: "First Meeting",
      emoji: "🌸",
      bgColor1: "#1a0520",
      bgColor2: "#3d0a35",
      groundColor: "#8B1A6B",
      objects: [
        {
          id: "p1_obj1",
          x: 0.25, y: 0.55,   // position as fraction of canvas size
          emoji: "💌",
          label: "First Message",
          // MESSAGE
          title: "The First message",
          message: "It started with a message on Instagram. At the time it seemed so small - just another conversation. Looking back now, it's crazy to think that one message would end up becoming one of the most important things in my life. I still smile when I look back at where it all began.",
          // PHOTO 
          photo:  "first-message.jpeg",
          photoBg: "linear-gradient(135deg, #ffb6c1, #c2185b)",
        },
        {
          id: "p1_obj2",
          x: 0.65, y: 0.50,
          emoji: "☕",
          label: "First Meeting",
          // MESSAGE: Write about your first date!
          title: "Our First Meeting",
          message: "Remember our first meeting? I was so nervous and you were so wonderful. I knew then that you were someone truly special.",
          // PHOTO: Replace with a photo from your first date
          photo: "first-meeting.mp4",
          photoBg: "linear-gradient(135deg, #f8c8d4, #e91e8c)",
        },
        {
          id: "p1_obj3",
          x: 0.45, y: 0.72,
          emoji: "🌟",
          label: "When I Knew",
          // MESSAGE: The moment you knew this was something special
          title: "When I Knew",
          message: "There wasn't one dramatic moment. It was a hundred little moments. The way you made me laugh, the way I looked forward to hearing from you, the way talking to you started feeling like the best part of my day. Somewhere along the way I realised you had become incredibly important to me.",
          photo: "when-i-knew.jpeg",
          photoBg: "linear-gradient(135deg, #c8a2c8, #7b2d8b)",
        },
      ],
      // EASTER EGG: Star hidden on Planet 1
      // Placed right on the walking path - easy to stumble into!
      hiddenStar: { x: 0.82, y: 0.60, id: "star_1" },
    },

    // ── PLANET 2: Favourite Memories ────────────────────
    2: {
      name: "Favourite Memories",
      emoji: "💜",
      bgColor1: "#0d0a20",
      bgColor2: "#1e1050",
      groundColor: "#3a2070",
      objects: [
        {
          id: "p2_obj1",
          x: 0.20, y: 0.52,
          emoji: "🎬",
          label: "Movie Nights",
          // MESSAGE: A favourite movie night or cozy memory
          title: "Movie Night Magic",
          message: "From watching movies together to getting completely distracted halfway through and talking about random things instead, some of my favourite nights have been spent with you. Even through a screen, you've always made ordinary evenings feel special.",
          photo: "movienight.jpeg",
          photoBg: "linear-gradient(135deg, #2d1b69, #6a35cc)",
        },
        {
          id: "p2_obj2",
          x: 0.55, y: 0.48,
          emoji: "🍕",
          label: "Our Favourite Chaos",
          // MESSAGE: A favourite food memory together
          title: "The Bird Mating Dance",
          message: "I don't think anyone else would understand half the things we do together. The random noises, the weird dances, the bird mating dance, and all the other ridiculous things that somehow become core memories. Being silly with you is one of my favourite things in the world.",
          photo: "birdmating.jpeg",
          photoBg: "linear-gradient(135deg, #ff9a9e, #fad0c4)",
        },
        {
          id: "p2_obj3",
          x: 0.78, y: 0.58,
          emoji: "😂",
          label: "Favourite Us",
          // MESSAGE: Reference your favourite inside joke!
          title: "Favourite Us",
          message: "Sometimes I look through our photos and realise how many moments we've already shared. Every picture tells a story, and every story somehow ends with me smiling",
          photo: "favouriteusv2.jpeg",
          photoBg: "linear-gradient(135deg, #a18cd1, #fbc2eb)",
        },
        {
          id: "p2_obj4",
          x: 0.38, y: 0.70,
          emoji: "🌙",
          label: "Late Nights",
          // MESSAGE: Late night memories - talking, stargazing, etc.
          title: "Just Us",
          message: "My favourite memories aren't always the big ones. They're the random conversations, the comfortable silences, the moments where we're doing absolutely nothing and yet I still wouldn't rather be anywhere else.",
          photo: "justus.mp4",
          photoBg: "linear-gradient(135deg, #0f2027, #203a43)",
        },
      ],
      // EASTER EGG: Star hidden on Planet 2 - sitting on the ground, far right
      hiddenStar: { x: 0.15, y: 0.63, id: "star_2" },
    },

    // ── PLANET 3: Long Distance Adventures ──────────────
    3: {
      name: "Across The Distance",
      emoji: "📡",
      bgColor1: "#030a18",
      bgColor2: "#071428",
      groundColor: "#0a2040",
      objects: [
        {
          id: "p3_obj1",
          x: 0.20, y: 0.58,
          emoji: "📞",
          label: "Our Calls",
          // MESSAGE: About your late night calls across timezones
          title: "Our Late Night Calls",
          message: "Different timezones, same sky. One of us always fighting sleep, neither of us ever wanting to hang up. Those calls are some of the best hours of my life.",
          photo: "screentime.jpeg",
          photoBg: "linear-gradient(135deg, #0a1628, #1a3a6e)",
        },
        {
          id: "p3_obj2",
          x: 0.55, y: 0.53,
          emoji: "✈️",
          label: "The Wait",
          // MESSAGE: About counting down to seeing each other
          title: "Counting Down",
          message: "Every morning I wake up and think: one day closer. The countdown lives in my head rent-free. Seeing you again is the thing I look forward to most in the world.",
          photo: "ticket.png",
          photoBg: "linear-gradient(135deg, #0d2137, #1565c0)",
        },
        {
          id: "p3_obj3",
          x: 0.78, y: 0.60,
          emoji: "🌙",
          label: "Same Moon",
          // MESSAGE: The comfort of looking at the same moon
          title: "We Share The Same Sky",
          message: "Whenever I miss you, I look up at the moon and remember - you can see it too. We're kilometres apart but living under the same stars every single night.",
          photo: "moon.jpeg",
          photoBg: "linear-gradient(135deg, #0d0a2e, #1a1060)",
        },
        {
          id: "p3_obj4",
          x: 0.38, y: 0.70,
          emoji: "💬",
          label: "Good Morning Texts",
          // MESSAGE: About the little daily messages that keep you close
          title: "Falling Asleep Together",
          message: "Every night we fall asleep on call, and every morning I wake up knowing you were there. It's become such a normal part of my life that I can't imagine my days without it. Somehow even sleeping feels better when we're together.",
          photo: "call.jpeg",
          photoBg: "linear-gradient(135deg, #1a2a50, #2d5a8e)",
        },
      ],
      // EASTER EGG: Star hidden on Planet 3 - near the right edge, on the ground
      hiddenStar: { x: 0.90, y: 0.65, id: "star_3" },
    },

    // ── PLANET 4: Future Dreams ──────────────────────────
    4: {
      name: "Future Dreams",
      emoji: "🌙",
      bgColor1: "#08010f",
      bgColor2: "#1a0830",
      groundColor: "#2d1050",
      objects: [
        {
          id: "p4_obj1",
          x: 0.25, y: 0.52,
          emoji: "🏡",
          label: "Same City",
          // MESSAGE: The dream of finally being in the same place
          title: "The Day We Close The Distance",
          message: "I think about the day we won't need countdowns anymore. No more calculating timezones, no more goodbyes through a screen. Just being able to see you whenever I want. Ordinary days together are the dream I've been looking forward to ever since we met.",
          photo: "samecity.mp4",
          photoBg: "linear-gradient(135deg, #4a1060, #9c27b0)",
        },
        {
          id: "p4_obj2",
          x: 0.62, y: 0.48,
          emoji: "🗺️",
          label: "Our First Trip",
          // MESSAGE: Places you want to visit together in person
          title: "Places We'll Go Together",
          message: "There are so many places I want to explore with you. New cities, random cafés, beautiful views, and all the little moments in between. Honestly though, I think my favourite part won't be the places themselves - it'll just be getting to experience them with you.",
          photo: "place.jpg",
          photoBg: "linear-gradient(135deg, #1a237e, #7b1fa2)",
        },
        {
          id: "p4_obj3",
          x: 0.43, y: 0.70,
          emoji: "💞",
          label: "Us, Eventually",
          // MESSAGE: The bigger picture of your future together
          title: "Every Version of Us",
          message: "Six months isn't a very long time in the grand scheme of things, but somehow you've already become such a huge part of my life. When I think about the future, you're there in every version of it. Every goal, every dream, every adventure somehow feels better when you're part of it.",
          photo: "us.jpeg",
          photoBg: "linear-gradient(135deg, #880e4f, #c2185b)",
        },
      ],
      // EASTER EGG: Star hidden on Planet 4 - sitting just left of centre on the ground
      hiddenStar: { x: 0.12, y: 0.62, id: "star_4" },
    },
  },

  // ─── BONUS EASTER EGG STAR (on the map screen itself) ───
  // EASTER EGG: There's an extra star hidden on the map screen.
  // The player has to tap the centre of the galaxy map to find it.
  // You can change this to be anywhere - just change mapBonusStarHint.
  mapBonusStar: { id: "star_5" },
  mapBonusStarHint: "💫 Try tapping the secret planet in the centre…",
};

// ════════════════════════════════════════════════════════════
// 2. STATE - Game state + localStorage
// ════════════════════════════════════════════════════════════
const SAVE_KEY = "anniversary_journey_save";

const State = {
  collectedStars: new Set(),
  visitedPlanets: new Set(),
  interactedObjects: new Set(),
  secretUnlocked: false,
  currentPlanet: null,

  load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      this.collectedStars   = new Set(data.stars   || []);
      this.visitedPlanets   = new Set(data.planets  || []);
      this.interactedObjects= new Set(data.objects  || []);
      this.secretUnlocked   = data.secret || false;
    } catch (e) {
      console.warn("Save load failed:", e);
    }
  },

  save() {
    try {
      const data = {
        stars:   [...this.collectedStars],
        planets: [...this.visitedPlanets],
        objects: [...this.interactedObjects],
        secret:  this.secretUnlocked,
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn("Save failed:", e);
    }
  },

  reset() {
    localStorage.removeItem(SAVE_KEY);
    this.collectedStars    = new Set();
    this.visitedPlanets    = new Set();
    this.interactedObjects = new Set();
    this.secretUnlocked    = false;
    this.currentPlanet     = null;
  },

  collectStar(id) {
    if (this.collectedStars.has(id)) return false;
    this.collectedStars.add(id);
    this.save();
    return true;
  },

  get starCount() { return this.collectedStars.size; },
  get allStarsCollected() { return this.starCount >= 5; },
};

// ════════════════════════════════════════════════════════════
// 3. STARS BG - Animated starfield canvas
// ════════════════════════════════════════════════════════════
const StarsBG = (() => {
  const canvas = document.getElementById("starCanvas");
  const ctx    = canvas.getContext("2d");
  let stars    = [];
  let raf;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    generateStars();
  }

  function generateStars() {
    const count = Math.floor((canvas.width * canvas.height) / 3200);
    stars = Array.from({ length: count }, () => ({
      x:        Math.random() * canvas.width,
      y:        Math.random() * canvas.height,
      r:        Math.random() * 1.5 + 0.3,
      alpha:    Math.random(),
      speed:    Math.random() * 0.008 + 0.002,
      phase:    Math.random() * Math.PI * 2,
      // Occasionally a slightly pink or gold tinted star
      hue:      Math.random() < 0.15
                  ? (Math.random() < 0.5 ? "255,182,193" : "255,215,0")
                  : "255,255,255",
    }));
  }

  function draw(ts) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = ts * 0.001;
    for (const s of stars) {
      const a = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * s.speed * 10 + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${s.hue},${a})`;
      ctx.fill();
    }
    raf = requestAnimationFrame(draw);
  }

  function start() {
    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(draw);
  }

  return { start };
})();

// ════════════════════════════════════════════════════════════
// 4. SCREENS - Screen transition manager
// ════════════════════════════════════════════════════════════
const Screens = (() => {
  const screens = document.querySelectorAll(".screen");
  let current   = "screen-loading";

  function go(id) {
    screens.forEach(s => {
      if (s.id === id) {
        s.classList.add("active");
      } else {
        s.classList.remove("active");
      }
    });
    current = id;
  }

  return { go, get current() { return current; } };
})();

// ════════════════════════════════════════════════════════════
// 5. MAP - Galaxy map planet selection
// ════════════════════════════════════════════════════════════
const Map = (() => {
  let mapBonusTapped = false;

  function updateUI() {
    // Update star counters
    document.querySelectorAll("#starCount, #starCountPlanet").forEach(el => {
      el.textContent = State.starCount;
    });

    // Update planet visited badges
    [1, 2, 3, 4].forEach(id => {
      const el = document.getElementById(`status-${id}`);
      if (el) el.textContent = State.visitedPlanets.has(String(id)) ? "✓" : "";
    });

    // Secret planet locked/unlocked
    const secretNode = document.getElementById("planet-secret");
    const secretOrb  = secretNode?.querySelector(".planet-orb");
    const secretStatus = document.getElementById("status-secret");

    if (State.allStarsCollected) {
      secretNode?.classList.remove("locked");
      secretNode?.classList.add("unlocked");
      if (secretOrb) secretOrb.textContent = "💫";
      if (secretStatus) secretStatus.textContent = "✨";
      document.getElementById("mapHint").textContent =
        "💫 The Secret Planet is unlocked - tap it!";
    } else {
      secretNode?.classList.add("locked");
      secretNode?.classList.remove("unlocked");
      if (secretOrb) secretOrb.textContent = "🔒";
      const remaining = 5 - State.starCount;
      document.getElementById("mapHint").textContent =
        `🌟 Find ${remaining} more star${remaining !== 1 ? "s" : ""} to unlock the secret…`;
    }
  }

  function bindEvents() {
    // Planet click handlers
    document.querySelectorAll(".planet-node[data-planet]").forEach(node => {
      node.addEventListener("click", () => {
        const id = node.dataset.planet;
        if (id === "secret") {
          if (State.allStarsCollected) {
            SecretPlanet.enter();
          } else {
            // Tease the player!
            const remaining = 5 - State.starCount;
            Popup.show({
              emoji: "🔒",
              title: "Not Yet…",
              message: `You need ${remaining} more hidden star${remaining !== 1 ? 's' : ''} to unlock this secret. Keep exploring! ✨`,
              showPhoto: false,
            });
          }
          return;
        }
        const planetId = parseInt(id);
        if (planetId >= 1 && planetId <= 4) {
          State.visitedPlanets.add(id);
          State.save();
          Game.loadPlanet(planetId);
        }
      });
    });

    // EASTER EGG: 5th star - tap the locked Secret Planet node on the map!
    // Using setTimeout so this runs after the planet-node click handlers are bound
    setTimeout(() => {
      document.getElementById("planet-secret")?.addEventListener("click", (e) => {
        if (mapBonusTapped || State.allStarsCollected) return;
        e.stopImmediatePropagation();
        const collected = State.collectStar(CONFIG.mapBonusStar.id);
        if (collected) {
          mapBonusTapped = true;
          showStarToast();
          updateUI();
          setTimeout(() => {
            const left = 5 - State.starCount;
            Popup.show({
              emoji: "⭐",
              title: "Hidden Star Found!",
              message: left > 0
                ? `Nice! You found the map secret. Still ${left} more hiding on the planets! 🌟`
                : "You found them all! The Secret Planet is now unlocked! ✨",
              showPhoto: false,
            });
          }, 500);
        }
      }, true);
    }, 0);
  }

  function enter() {
    updateUI();
    Screens.go("screen-map");
  }

  return { enter, updateUI, bindEvents };
})();

// ════════════════════════════════════════════════════════════
// 6. GAME - Planet explorer canvas engine
// ════════════════════════════════════════════════════════════
const Game = (() => {
  const canvas = document.getElementById("gameCanvas");
  const ctx    = canvas.getContext("2d");

  // Player state
  const player = {
    x: 0.5, y: 0.6,    // fraction of canvas
    speed: 0.003,
    size: 22,
    facing: 1,          // 1 = right, -1 = left
    moving: false,
    step: 0,
  };

  // Input state
  const keys = { up: false, down: false, left: false, right: false };
  let activePlanetData = null;
  let nearbyObject     = null;
  let raf;

  // Floating particles for atmosphere
  let particles = [];

  // ── Setup ──────────────────────────────────────────────
  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  // ── Load a planet ──────────────────────────────────────
  function loadPlanet(id) {
    State.currentPlanet = id;
    activePlanetData    = CONFIG.planets[id];
    player.x = 0.5;
    player.y = 0.6;
    particles = generateParticles();
    nearbyObject = null;

    document.getElementById("planetTitle").textContent =
      `${activePlanetData.emoji} ${activePlanetData.name}`;

    Map.updateUI();
    Screens.go("screen-planet");
    resize();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  }

  function generateParticles() {
    return Array.from({ length: 18 }, () => ({
      x:     Math.random(),
      y:     Math.random() * 0.5 + 0.1,
      size:  Math.random() * 4 + 2,
      alpha: Math.random() * 0.5 + 0.1,
      speed: Math.random() * 0.0003 + 0.0001,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  // ── Game loop ──────────────────────────────────────────
  function loop(ts) {
    if (Screens.current !== "screen-planet") return;
    raf = requestAnimationFrame(loop);
    update(ts);
    render(ts);
  }

  function update(ts) {
    const pd = activePlanetData;
    if (!pd) return;

    // Movement
    let dx = 0, dy = 0;
    if (keys.left)  dx -= 1;
    if (keys.right) dx += 1;
    if (keys.up)    dy -= 0.7;
    if (keys.down)  dy += 0.7;

    player.moving = (dx !== 0 || dy !== 0);
    if (dx !== 0) player.facing = dx > 0 ? 1 : -1;
    if (player.moving) player.step = ts * 0.01;

    const spd = player.speed;
    player.x = Math.max(0.05, Math.min(0.95, player.x + dx * spd));
    player.y = Math.max(0.35, Math.min(0.82, player.y + dy * spd));

    // Check proximity to interactable objects
    nearbyObject = null;
    const allObjects = [
      ...pd.objects,
      ...(pd.hiddenStar && !State.collectedStars.has(pd.hiddenStar.id)
          ? [{ ...pd.hiddenStar, _isStar: true, emoji: "⭐" }]
          : []),
    ];

    for (const obj of allObjects) {
      // Stars have a much bigger pickup radius so they're easy to find
      const pickupRadius = obj._isStar ? 90 : 55;
      const dist = Math.hypot(obj.x - player.x, (obj.y - 0.06) - player.y) * canvas.width;
      if (dist < pickupRadius) {
        nearbyObject = obj;
        break;
      }
    }

    // Auto-collect hidden star on contact
    if (nearbyObject?._isStar) {
      const collected = State.collectStar(nearbyObject.id);
      if (collected) {
        showStarToast();
        Map.updateUI();
        nearbyObject = null;
      }
    }

    // Particle drift
    const t = ts * 0.001;
    for (const p of particles) {
      p.x += Math.sin(t * p.speed * 6 + p.phase) * 0.0002;
      if (p.x > 1.05) p.x = -0.05;
      if (p.x < -0.05) p.x = 1.05;
    }
  }

  function render(ts) {
    const W = canvas.width, H = canvas.height;
    const pd = activePlanetData;
    if (!pd) return;
    ctx.clearRect(0, 0, W, H);

    // Sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, H * 0.65);
    sky.addColorStop(0, pd.bgColor1);
    sky.addColorStop(1, pd.bgColor2);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Ground
    const groundY = H * 0.75;
    ctx.fillStyle = pd.groundColor;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    // Gentle wavy ground
    for (let x = 0; x <= W; x += W / 8) {
      ctx.lineTo(x, groundY + Math.sin(x * 0.01 + ts * 0.0003) * 6);
    }
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    // Ground highlight
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    for (let x = 0; x <= W; x += W / 8) {
      ctx.lineTo(x, groundY + Math.sin(x * 0.01 + ts * 0.0003) * 6);
    }
    ctx.stroke();

    // Floating particles
    const t = ts * 0.001;
    for (const p of particles) {
      const a = p.alpha * (0.6 + 0.4 * Math.sin(t * 1.5 + p.phase));
      ctx.beginPath();
      ctx.arc(p.x * W, p.y * H + Math.sin(t * 0.4 + p.phase) * 10, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,182,193,${a * 0.25})`;
      ctx.fill();
    }

    // ── Draw interactable objects ──
    const allObjs = [
      ...pd.objects,
      ...(pd.hiddenStar && !State.collectedStars.has(pd.hiddenStar.id)
          ? [{ ...pd.hiddenStar, _isStar: true, emoji: "⭐" }]
          : []),
    ];

    for (const obj of allObjs) {
      const ox = obj.x * W;
      const oy = obj.y * H;
      const isNearby = nearbyObject?.id === obj.id;
      const isStar   = obj._isStar;

      // Glow ring if nearby
      if (isNearby) {
        const glow = isStar
          ? "rgba(255,215,0,0.3)"
          : "rgba(255,182,193,0.25)";
        ctx.beginPath();
        ctx.arc(ox, oy, isStar ? 28 : 36, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();
      }

      // Object emoji
      ctx.save();
      ctx.font = isStar ? "26px serif" : "32px serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      // Bobbing animation
      const bob = Math.sin(t * (isStar ? 2.5 : 1.8) + obj.x * 10) * 5;

      // Star twinkle effect
      if (isStar) {
        ctx.globalAlpha = 0.7 + 0.3 * Math.abs(Math.sin(t * 3));
      }

      ctx.fillText(obj.emoji, ox, oy - 12 + bob);
      ctx.restore();

      // Label below object
      if (!isStar) {
        ctx.save();
        ctx.font = "bold 11px 'Courier New'";
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.fillStyle = isNearby
          ? "rgba(255,182,193,0.95)"
          : "rgba(240,230,255,0.55)";
        ctx.fillText(obj.label || "", ox, oy + 10 + bob);
        ctx.restore();
      }

      // Prompt bubble when nearby
      if (isNearby && !isStar) {
        drawPromptBubble(ctx, ox, oy - 54 + bob);
      }
    }

    // ── Draw player (pixel astronaut) ──────────────────
    const px = player.x * W;
    const py = player.y * H;
    const ps = player.size;
    const walkBob = player.moving ? Math.sin(player.step * 0.3) * 3 : 0;

    ctx.save();
    ctx.translate(px, py + walkBob);
    ctx.scale(player.facing, 1);

    // Shadow
    ctx.beginPath();
    ctx.ellipse(0, ps * 0.8, ps * 0.5, ps * 0.12, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.fill();

    // Body (white suit)
    roundRect(ctx, -ps * 0.4, -ps * 0.1, ps * 0.8, ps * 0.7, ps * 0.15);
    ctx.fillStyle = "#f0e6ff";
    ctx.fill();
    ctx.strokeStyle = "rgba(200,162,200,0.6)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Helmet
    ctx.beginPath();
    ctx.arc(0, -ps * 0.28, ps * 0.38, 0, Math.PI * 2);
    ctx.fillStyle = "#d0c0f0";
    ctx.fill();
    ctx.strokeStyle = "rgba(200,162,200,0.5)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Visor
    ctx.beginPath();
    ctx.arc(ps * 0.06, -ps * 0.28, ps * 0.24, -Math.PI * 0.7, Math.PI * 0.1);
    ctx.fillStyle = "rgba(255,105,180,0.55)";
    ctx.fill();

    // Visor shine
    ctx.beginPath();
    ctx.arc(-ps * 0.04, -ps * 0.38, ps * 0.08, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.fill();

    // Heart on suit
    ctx.font = `${ps * 0.4}px serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("❤", 0, ps * 0.22);

    // Legs
    const legSwing = player.moving ? Math.sin(player.step * 0.3) * 6 : 0;
    ctx.fillStyle = "#d8c8f8";
    ctx.strokeStyle = "rgba(200,162,200,0.4)";
    ctx.lineWidth = 1;

    // Left leg
    roundRect(ctx, -ps * 0.28, ps * 0.55, ps * 0.22, ps * 0.38, ps * 0.06);
    ctx.save(); ctx.translate(0, legSwing * 0.3);
    ctx.fill(); ctx.stroke();
    ctx.restore();

    // Right leg
    roundRect(ctx, ps * 0.06, ps * 0.55, ps * 0.22, ps * 0.38, ps * 0.06);
    ctx.save(); ctx.translate(0, -legSwing * 0.3);
    ctx.fill(); ctx.stroke();
    ctx.restore();

    ctx.restore();

    // ── HUD hints ──────────────────────────────────────
    // Show interact hint
    if (nearbyObject && !nearbyObject._isStar) {
      ctx.save();
      ctx.font = "bold 12px 'Courier New'";
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(255,215,0,0.9)";
      ctx.fillText(
        "[ SPACE / E / tap Explore ]",
        W * 0.5,
        H - 80
      );
      ctx.restore();
    }
  }

  // ── Helper: rounded rectangle ──────────────────────
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arcTo(x + w, y, x + w, y + r, r);
    ctx.lineTo(x + w, y + h - r);
    ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
    ctx.lineTo(x + r, y + h);
    ctx.arcTo(x, y + h, x, y + h - r, r);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
    ctx.closePath();
  }

  // ── Helper: prompt bubble ──────────────────────────
  function drawPromptBubble(ctx, x, y) {
    const text = "Press E";
    ctx.save();
    ctx.font = "bold 11px 'Courier New'";
    const tw = ctx.measureText(text).width;
    const bw = tw + 16, bh = 22;
    ctx.fillStyle = "rgba(255,105,180,0.85)";
    ctx.beginPath();
    ctx.roundRect(x - bw / 2, y - bh / 2, bw, bh, 6);
    ctx.fill();
    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  // ── Interact with nearby object ────────────────────
  function interact() {
    if (!nearbyObject || nearbyObject._isStar) return;
    const obj = nearbyObject;
    State.interactedObjects.add(obj.id);
    State.save();
    Popup.show({
      emoji:     obj.emoji,
      title:     obj.title || obj.label,
      message:   obj.message,
      photoBg:   obj.photoBg,
      photoSrc:  obj.photo,
      showPhoto: true,
    });
  }

  // ── Keyboard input ────────────────────────────────
  window.addEventListener("keydown", e => {
    if (!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","w","a","s","d","W","A","S","D"," ","e","E"].includes(e.key)) return;
    e.preventDefault();
    if (e.key === "ArrowUp"    || e.key === "w" || e.key === "W") keys.up    = true;
    if (e.key === "ArrowDown"  || e.key === "s" || e.key === "S") keys.down  = true;
    if (e.key === "ArrowLeft"  || e.key === "a" || e.key === "A") keys.left  = true;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keys.right = true;
    if (e.key === " " || e.key === "e" || e.key === "E") interact();
  });

  window.addEventListener("keyup", e => {
    if (e.key === "ArrowUp"    || e.key === "w" || e.key === "W") keys.up    = false;
    if (e.key === "ArrowDown"  || e.key === "s" || e.key === "S") keys.down  = false;
    if (e.key === "ArrowLeft"  || e.key === "a" || e.key === "A") keys.left  = false;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keys.right = false;
  });

  // ── D-pad mobile controls ─────────────────────────
  document.querySelectorAll(".dpad-btn[data-dir]").forEach(btn => {
    const dir = btn.dataset.dir;
    const startKey = () => { keys[dir] = true; };
    const stopKey  = () => { keys[dir] = false; };
    btn.addEventListener("touchstart",  e => { e.preventDefault(); startKey(); }, { passive: false });
    btn.addEventListener("touchend",    e => { e.preventDefault(); stopKey();  }, { passive: false });
    btn.addEventListener("mousedown",   startKey);
    btn.addEventListener("mouseup",     stopKey);
    btn.addEventListener("mouseleave",  stopKey);
  });

  document.getElementById("btnInteract")?.addEventListener("click", () => {
    interact();
  });

  // ── Window resize ─────────────────────────────────
  window.addEventListener("resize", resize);

  // ── Back to map ───────────────────────────────────
  document.getElementById("btnPlanetBack")?.addEventListener("click", () => {
    cancelAnimationFrame(raf);
    Object.assign(keys, { up: false, down: false, left: false, right: false });
    Map.enter();
  });

  return { loadPlanet };
})();

// ════════════════════════════════════════════════════════════
// 7. POPUP - Dialogue / memory popup
// ════════════════════════════════════════════════════════════
const Popup = (() => {
  const el      = document.getElementById("popup");
  const emoji   = document.getElementById("popupEmoji");
  const title   = document.getElementById("popupTitle");
  const msg     = document.getElementById("popupMessage");
  const photoW  = document.getElementById("popupPhotoWrap");
  const photo   = document.getElementById("popupPhoto");
  const btnClose= document.getElementById("popupClose");

  function show({ emoji: e, title: t, message: m, photoBg, photoSrc, showPhoto = true }) {
    emoji.textContent = e || "💖";
    title.textContent = t || "";
    msg.textContent   = m || "";

    if (showPhoto) {
      photoW.style.display = "block";
      photo.style.background = photoBg || "linear-gradient(135deg,#ffb6c1,#ff69b4)";

      // PHOTO: If a real photo src is provided, show it
      // You can add: photo.innerHTML = `<img src="${photoSrc}" class="popup-photo-img" />`
        if (photoSrc) {
        // Stop previous video before replacing
        const prevVid = photo.querySelector("video");
        if (prevVid) prevVid.pause();
        photo.style.background = "none";
        const isVideo = /\.(mp4|webm|mov)$/i.test(photoSrc);
        if (isVideo) {
          photo.style.background = "none";
          photo.innerHTML = `<video style="width:100%;height:auto;max-height:260px;border-radius:8px;display:block;" controls playsinline muted><source src="${photoSrc}" type="video/mp4"></video>`;
        } else {
          photo.innerHTML = `<img src="${photoSrc}" alt="${t}" style="width:100%;height:auto;max-height:260px;object-fit:contain;border-radius:8px;display:block;" />`;
        }
      } else {
        photo.innerHTML = `<span class="photo-icon">${e || "📸"}</span>`;
      }
    } else {
      photoW.style.display = "none";
    }

    el.classList.remove("hidden");
  }

  function hide() {
    // Pause any video inside the popup when closing
    const vid = photo.querySelector("video");
    if (vid) vid.pause();
    el.classList.add("hidden");
  }

  btnClose.addEventListener("click", hide);
  el.addEventListener("click", ev => {
    if (ev.target === el) hide();
  });

  return { show, hide };
})();

// ════════════════════════════════════════════════════════════
// 8. SECRET PLANET - Love letter, gallery, confetti
// ════════════════════════════════════════════════════════════
const SecretPlanet = (() => {

  function showPhase(id) {
    document.querySelectorAll(".archive-phase").forEach(el => {
      el.classList.add("hidden");
    });
    const target = document.getElementById(id);
    if (target) target.classList.remove("hidden");
    // Scroll secret screen to top when switching phases
    const screen = document.getElementById("screen-secret");
    if (screen) screen.scrollTop = 0;
  }

  function enter() {
    if (!State.allStarsCollected) return;
    State.secretUnlocked = true;
    State.save();
    Screens.go("screen-secret");
    Music.celebrate?.();

    // Always reset to opening phase on entry
    showPhase("phase-opening");
    spawnConfetti();
    spawnOpeningStars();
  }

  // Phase 1 → 2
  document.getElementById("btnEnterArchive")?.addEventListener("click", () => {
    showPhase("phase-memories");
  });

  // Phase 2 → 3
  document.getElementById("btnToCore")?.addEventListener("click", () => {
    showPhase("phase-core");
    // Reveal message and button after a short delay for drama
    setTimeout(() => {
      const msg = document.getElementById("coreMessage");
      const btn = document.getElementById("btnToLetter");
      if (msg) msg.classList.remove("hidden");
      setTimeout(() => {
        if (btn) btn.classList.remove("hidden");
      }, 1200);
    }, 600);
  });

  // Phase 3 → 4
  document.getElementById("btnToLetter")?.addEventListener("click", () => {
    showPhase("phase-letter");
    spawnEndingStars();
    typeLetter();
  });

  function typeLetter() {
    const el   = document.getElementById("letterBody");
    const text = CONFIG.loveLetter;
    el.innerHTML = "";
    // Hide actions until letter finishes
    const actions = document.getElementById("secretActions");
    if (actions) actions.classList.add("hidden");
    let i = 0;

    // Delay the typing start slightly for drama
    setTimeout(() => {
      const timer = setInterval(() => {
        if (i >= text.length) {
          clearInterval(timer);
          // Show the action buttons once letter is done
          setTimeout(() => {
            if (actions) actions.classList.remove("hidden");
          }, 600);
          return;
        }
        const ch = text[i++];
        const span = document.createElement("span");
        span.className = "letter-char";
        span.textContent = ch;
        span.style.animationDelay = "0s";
        el.appendChild(span);
        // Auto-scroll inside the letter
        el.scrollTop = el.scrollHeight;
      }, 28);
    }, 800);
  }

  function spawnOpeningStars() {
    const container = document.getElementById("openingStars");
    if (!container) return;
    container.innerHTML = "";
    for (let i = 0; i < 30; i++) {
      const el = document.createElement("div");
      el.style.cssText = `
        position:absolute;
        left:${Math.random()*100}%;
        top:${Math.random()*100}%;
        width:${Math.random()*3+1}px;
        height:${Math.random()*3+1}px;
        background:white;
        border-radius:50%;
        opacity:${Math.random()*0.8+0.2};
        animation: twinkle ${Math.random()*3+2}s ease-in-out infinite;
        animation-delay:${Math.random()*2}s;
      `;
      container.appendChild(el);
    }
  }

  function spawnEndingStars() {
    const container = document.getElementById("endingStars");
    if (!container) return;
    container.innerHTML = "";
    for (let i = 0; i < 40; i++) {
      const el = document.createElement("div");
      el.style.cssText = `
        position:absolute;
        left:${Math.random()*100}%;
        top:${Math.random()*100}%;
        width:${Math.random()*3+1}px;
        height:${Math.random()*3+1}px;
        background:white;
        border-radius:50%;
        opacity:${Math.random()*0.7+0.2};
        animation: twinkle ${Math.random()*3+2}s ease-in-out infinite;
        animation-delay:${Math.random()*2}s;
      `;
      container.appendChild(el);
    }
  }

  function spawnConfetti() {
    const container = document.getElementById("confettiContainer");
    container.innerHTML = "";
    const colors = ["#ff69b4","#ffb6c1","#ffd700","#c8a2c8","#ff1493","#fff"];
    const shapes = ["♥","★","✦","·","✿"];

    for (let i = 0; i < 80; i++) {
      const el = document.createElement("div");
      el.className = "confetti-piece";
      el.style.left       = `${Math.random() * 100}%`;
      el.style.color      = colors[Math.floor(Math.random() * colors.length)];
      el.style.fontSize   = `${Math.random() * 14 + 8}px`;
      el.style.animationDuration  = `${Math.random() * 3 + 2.5}s`;
      el.style.animationDelay     = `${Math.random() * 2}s`;
      el.textContent = shapes[Math.floor(Math.random() * shapes.length)];
      el.style.background = "transparent";
      el.style.width  = "auto";
      el.style.height = "auto";
      container.appendChild(el);
    }

    // Second wave of confetti
    setTimeout(() => {
      for (let i = 0; i < 60; i++) {
        const el = document.createElement("div");
        el.className = "confetti-piece";
        el.style.left = `${Math.random() * 100}%`;
        el.style.color = colors[Math.floor(Math.random() * colors.length)];
        el.style.fontSize = `${Math.random() * 12 + 6}px`;
        el.style.animationDuration = `${Math.random() * 2.5 + 2}s`;
        el.style.animationDelay = `${Math.random() * 1.5}s`;
        el.textContent = shapes[Math.floor(Math.random() * shapes.length)];
        el.style.background = "transparent";
        el.style.width = "auto";
        el.style.height = "auto";
        container.appendChild(el);
      }
    }, 2000);
  }

  document.getElementById("btnMapFromSecret")?.addEventListener("click", () => {
    Map.enter();
  });

  document.getElementById("btnReplay")?.addEventListener("click", () => {
    State.reset();
    // Reset core phase hidden elements for re-entry
    document.getElementById("coreMessage")?.classList.add("hidden");
    document.getElementById("btnToLetter")?.classList.add("hidden");
    Screens.go("screen-menu");
    document.getElementById("btnContinue").style.display = "none";
  });

  return { enter };
})();

// ════════════════════════════════════════════════════════════
// 9. MUSIC - Background audio hooks
//
// MUSIC: To add background music:
//   1. Add your .mp3 file to a /music/ folder
//   2. Uncomment the <audio> tag in index.html
//   3. Set the src attribute to your file path
//   4. The music prompt will appear asking if user wants music
//
// Suggested romantic songs (search for lo-fi or acoustic covers):
//   • "Can't Help Falling in Love" - Elvis Presley
//   • "Lover" - Taylor Swift
//   • "Bloom" - The Paper Kites
//   • "From the Start" - Laufey
//   • "Golden Hour" - JVKE
// ════════════════════════════════════════════════════════════
const Music = (() => {
  const audio = document.getElementById("bgMusic");

  function play()    { audio?.play().catch(() => {}); }
  function pause()   { audio?.pause(); }
  function celebrate() {
    // Optional: play louder / change track on secret planet
    if (audio) audio.volume = 0.8;
  }

  // Music prompt
  const prompt  = document.getElementById("musicPrompt");
  const btnYes  = document.getElementById("btnMusicYes");
  const btnNo   = document.getElementById("btnMusicNo");

  function showPrompt() {
    if (!audio) return; // Only show if audio element exists
    prompt.classList.remove("hidden");
  }

  btnYes?.addEventListener("click", () => {
    prompt.classList.add("hidden");
    play();
  });

  btnNo?.addEventListener("click", () => {
    prompt.classList.add("hidden");
  });

  return { play, pause, celebrate, showPrompt };
})();

// ════════════════════════════════════════════════════════════
// HELPERS
// ════════════════════════════════════════════════════════════

/**
 * Show the "star collected" toast notification briefly
 */
function showStarToast() {
  const toast = document.getElementById("starToast");
  toast.classList.remove("hidden");
  setTimeout(() => {
    toast.classList.add("hidden");
  }, 2200);
}

// ════════════════════════════════════════════════════════════
// 10. INIT - Bootstrap everything on page load
// ════════════════════════════════════════════════════════════
document.addEventListener("DOMContentLoaded", () => {

  // Start animated starfield
  StarsBG.start();

  // Load saved game state
  State.load();

  // Simulate loading screen (gives time for canvas to init)
  setTimeout(() => {
    Screens.go("screen-menu");

    // Show continue button if there's a saved game
    if (State.starCount > 0 || State.visitedPlanets.size > 0) {
      document.getElementById("btnContinue").style.display = "block";
    }

    // Prompt for music after a short delay
    setTimeout(() => Music.showPrompt(), 1500);
  }, 2400);

  // ── Menu buttons ──
  document.getElementById("btnStart")?.addEventListener("click", () => {
    State.reset();
    Map.enter();
  });

  document.getElementById("btnContinue")?.addEventListener("click", () => {
    Map.enter();
  });

  // ── Map back button ──
  document.getElementById("btnMapBack")?.addEventListener("click", () => {
    Screens.go("screen-menu");
  });

  // ── Map setup ──
  Map.bindEvents();

  // ── Prevent scroll bounce on mobile ──
  document.addEventListener("touchmove", e => {
    if (e.cancelable) e.preventDefault();
  }, { passive: false });

  // ── Debug shortcut (hold Shift+D to log state) ──
  // Useful for testing - remove before giving as a gift if you like!
  document.addEventListener("keydown", e => {
    if (e.shiftKey && e.key === "D") {
      console.log("🌟 Game State:", {
        stars:   [...State.collectedStars],
        planets: [...State.visitedPlanets],
        secret:  State.secretUnlocked,
      });
    }
  });

  // ── roundRect polyfill for older browsers ──
  if (!CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function(x, y, w, h, r) {
      const R = Math.min(r, w / 2, h / 2);
      this.beginPath();
      this.moveTo(x + R, y);
      this.lineTo(x + w - R, y);
      this.arcTo(x + w, y,     x + w, y + R,     R);
      this.lineTo(x + w, y + h - R);
      this.arcTo(x + w, y + h, x + w - R, y + h, R);
      this.lineTo(x + R, y + h);
      this.arcTo(x, y + h, x, y + h - R, R);
      this.lineTo(x, y + R);
      this.arcTo(x, y, x + R, y, R);
      this.closePath();
    };
  }
});

/*
 * ============================================================
 * GITHUB PAGES DEPLOYMENT GUIDE
 * ============================================================
 * 1. Create a new repository on GitHub (e.g. "our-journey")
 * 2. Upload index.html, style.css, script.js
 * 3. (Optional) Create a /photos/ folder and add your images
 * 4. (Optional) Create a /music/ folder and add your .mp3
 * 5. Go to Settings → Pages → Deploy from main branch
 * 6. Your game is live at: https://yourusername.github.io/our-journey
 *
 * ============================================================
 * ADDING YOUR PHOTOS
 * ============================================================
 * In the CONFIG object above, each object has a `photo` field.
 * Change null to your image path, e.g.:
 *   photo: "photos/first-date.jpg"
 *
 * In index.html, find the gallery and change the
 * photo-placeholder divs to <img> tags.
 * ============================================================
 */
