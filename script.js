document.addEventListener("DOMContentLoaded", () => {
  const $ = (id) => document.getElementById(id);

  // =========================
  // LOADING / START ENGINE
  // =========================

  const intro = $("intro");
  const loading = $("loading");
  const mainPage = $("mainPage");

  const startButton = $("startButton");
  const progress = $("progress");
  const loadingPercent = $("loadingPercent");
  const loadingStatus = $("loadingStatus");
  const raceCar = $("raceCar");

  const loadingMessages = [
    { at: 0, text: "CHECKING SYSTEMS" },
    { at: 20, text: "WARMING UP THE ENGINE" },
    { at: 45, text: "BUILDING SPEED" },
    { at: 70, text: "ENTERING THE GRID" },
    { at: 90, text: "LIGHTS OUT SOON" },
    { at: 100, text: "WELCOME TO MONZA" }
  ];

  let loadingStarted = false;
  let loadingInterval = null;
  let loadingTimeout = null;

  startButton.addEventListener("click", () => {
    if (loadingStarted) return;

    loadingStarted = true;

    intro.classList.add("hidden");
    loading.classList.remove("hidden");

    let percent = 0;

    progress.style.width = "0%";
    raceCar.style.left = "0%";
    loadingPercent.textContent = "0%";
    loadingStatus.textContent = loadingMessages[0].text;

    loadingInterval = setInterval(() => {
      const increment = percent < 35
        ? Math.floor(Math.random() * 4) + 2
        : percent < 75
          ? Math.floor(Math.random() * 7) + 4
          : Math.floor(Math.random() * 4) + 2;

      percent = Math.min(100, percent + increment);

      progress.style.width = `${percent}%`;
      raceCar.style.left = `${percent}%`;
      loadingPercent.textContent = `${percent}%`;

      const currentMessage = [...loadingMessages]
        .reverse()
        .find((message) => percent >= message.at);

      if (currentMessage) {
        loadingStatus.textContent = currentMessage.text;
      }

      if (percent >= 100) {
        clearInterval(loadingInterval);

        loadingTimeout = setTimeout(() => {
          loading.classList.add("hidden");
          mainPage.classList.remove("hidden");

          showScreen(0);
        }, 650);
      }
    }, 115);
  });


  // =========================
  // CLOCK
  // =========================

  function updateClock() {
    const clock = $("clock");

    if (!clock) return;

    clock.textContent = new Date().toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
  }

  updateClock();
  setInterval(updateClock, 1000);


  // =========================
  // SCREEN NAVIGATION
  // =========================

  const screens = [
    "home",
    "about",
    "gallery",
    "playlist",
    "random",
    "contact",
    "exit"
  ];

  const screenNames = [
    "THE ENTRANCE",
    "WHO AM I?",
    "VISUAL ARCHIVE",
    "SOUND SYSTEM",
    "RANDOM ACCESS",
    "GET IN TOUCH",
    "END OF TRANSMISSION"
  ];

  let currentScreen = 0;

  const levelText = $("levelText");
  const levelName = $("levelName");
  const skipMenu = $("skipMenu");

  const backButton = $("backButton");
  const nextButton = $("nextButton");

  function runTypewriter(container) {
    if (!container) return;

    container.querySelectorAll(".typewriter").forEach((element) => {
      if (element.dataset.typed === "yes") return;

      const fullText = element.textContent.trim();

      element.dataset.typed = "yes";
      element.textContent = "";

      let index = 0;

      const timer = setInterval(() => {
        element.textContent += fullText.charAt(index);

        index += 1;

        if (index >= fullText.length) {
          clearInterval(timer);
          element.classList.remove("typewriter");
        }
      }, 22);
    });
  }

  function showScreen(index) {
    if (index < 0 || index >= screens.length) return;

    currentScreen = index;

    document.querySelectorAll(".game-screen").forEach((screen) => {
      screen.classList.remove("active");
    });

    const selectedScreen = $(screens[index]);

    selectedScreen.classList.add("active");

    runTypewriter(selectedScreen);

    levelText.textContent =
      `LEVEL ${String(index + 1).padStart(2, "0")} / 07`;

    levelName.textContent = screenNames[index];

    skipMenu.value = String(index);

    backButton.disabled = index === 0;
    nextButton.disabled = index === screens.length - 1;
  }

  nextButton.addEventListener("click", () => {
    showScreen(Math.min(currentScreen + 1, screens.length - 1));
  });

  backButton.addEventListener("click", () => {
    showScreen(Math.max(currentScreen - 1, 0));
  });

  skipMenu.addEventListener("change", () => {
    showScreen(Number(skipMenu.value));
  });

  $("homeLogo").addEventListener("click", () => {
    showScreen(0);
  });

  $("homeContinue").addEventListener("click", () => {
    showScreen(1);
  });

  $("restartButton").addEventListener("click", () => {
    showScreen(0);
  });


  // =========================
  // BACKGROUND MUSIC
  // =========================

  const bgMusic = $("bgMusic");
  const musicButton = $("musicButton");

  bgMusic.volume = 0.25;

  function updateMusicButton() {
    musicButton.textContent = bgMusic.paused
      ? "♫ MUSIC: OFF"
      : "♫ MUSIC: ON";
  }

  musicButton.addEventListener("click", async () => {
    if (bgMusic.paused) {
      try {
        await bgMusic.play();
      } catch (error) {
        console.warn(
          "Background music belum tersedia:",
          error
        );
      }
    } else {
      bgMusic.pause();
    }

    updateMusicButton();
  });

  bgMusic.addEventListener("play", updateMusicButton);
  bgMusic.addEventListener("pause", updateMusicButton);


  // =========================
  // GALLERY MODAL
  // =========================

  const galleryModal = $("galleryModal");

  function closeGallery() {
    galleryModal.classList.add("hidden");
  }

  document.querySelectorAll(".gallery-card").forEach((card) => {
    card.addEventListener("click", () => {
      $("modalTitle").textContent =
        card.dataset.title || "MEMORY";

      $("modalDescription").textContent =
        card.dataset.description || "A moment worth keeping.";

      galleryModal.classList.remove("hidden");

      $("closeModal").focus();
    });
  });

  $("closeModal").addEventListener("click", closeGallery);

  galleryModal.addEventListener("click", (event) => {
    if (event.target === galleryModal) {
      closeGallery();
    }
  });


  // =========================
  // RANDOM MESSAGE
  // =========================

  const messages = [
    "YOU ARE NOT EVERYONE'S CUP OF TEA.",
    "MAKE YOUR OWN DAMN RULES.",
    "STAY WEIRD. STAY REAL.",
    "YOUR VIBE ATTRACTS YOUR TRIBE.",
    "LESS TALK, MORE ACTION.",
    "BE THE PLOT TWIST.",
    "NOTHING TO PROVE. EVERYTHING TO CREATE.",
    "KEEP YOUR ENERGY EXPENSIVE."
  ];

  let lastMessageIndex = -1;

  $("randomButton").addEventListener("click", () => {
    let index = Math.floor(Math.random() * messages.length);

    while (
      messages.length > 1 &&
      index === lastMessageIndex
    ) {
      index = Math.floor(Math.random() * messages.length);
    }

    lastMessageIndex = index;

    $("randomMessage").textContent = messages[index];
  });


  // =========================
  // PLAYLIST
  // =========================

  const playlistAudio = $("playlistAudio");

  const trackTitle = $("trackTitle");
  const trackArtist = $("trackArtist");
  const trackCardNumber = $("trackCardNumber");
  const activeTrackCard = $("activeTrackCard");

  const playPauseButton = $("playPauseButton");
  const previousTrack = $("previousTrack");
  const nextTrackButton = $("nextTrack");

  const shuffleButton = $("shuffleButton");
  const repeatButton = $("repeatButton");

  const progressBar = $("progressBar");
  const currentTime = $("currentTime");
  const duration = $("duration");

  const volumeBar = $("volumeBar");
  const trackCount = $("trackCount");


  // GANTI NAMA LAGU DAN FILE SESUAI KOLEKSI KAMU
  const tracks = [
    {
      title: "Immortal Love Song",
      artist: "MahadewA",
      file: "music/track1.mp3"
    },
    {
      title: "Creep",
      artist: "Radiohead",
      file: "music/track2.mp3"
    },
    {
      title: "Dance, Habibi",
      artist: "Ali",
      file: "music/track3.mp3"
    },
    {
      title: "When the Sun Hits",
      artist: "Slowdive",
      file: "music/track4.mp3"
    }
  ];

  let currentTrack = 0;
  let shuffleEnabled = false;
  let repeatEnabled = false;

  trackCount.textContent =
    `${String(tracks.length).padStart(2, "0")} TRACKS`;


  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) {
      return "0:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainder = Math.floor(seconds % 60);

    return `${minutes}:${String(remainder).padStart(2, "0")}`;
  }


  function animateCard() {
    activeTrackCard.classList.remove("card-change");

    // Memicu ulang animasi kartu.
    void activeTrackCard.offsetWidth;

    activeTrackCard.classList.add("card-change");
  }


  function updateTrackCard() {
    const track = tracks[currentTrack];

    if (!track) return;

    trackTitle.textContent = track.title;
    trackArtist.textContent = track.artist;

    trackCardNumber.textContent =
      `${String(currentTrack + 1).padStart(2, "0")} / ${String(tracks.length).padStart(2, "0")}`;

    animateCard();
  }


  async function loadTrack(index, autoplay = false) {
    if (!tracks.length) return;

    currentTrack =
      (index + tracks.length) % tracks.length;

    updateTrackCard();

    playlistAudio.src = tracks[currentTrack].file;
    playlistAudio.load();

    progressBar.value = 0;

    currentTime.textContent = "0:00";
    duration.textContent = "0:00";

    if (autoplay) {
      try {
        await playlistAudio.play();
      } catch (error) {
        console.warn(
          "Lagu tidak bisa diputar. Periksa lokasi file:",
          tracks[currentTrack].file,
          error
        );
      }
    }
  }


  function getNextTrackIndex() {
    if (!shuffleEnabled || tracks.length < 2) {
      return (currentTrack + 1) % tracks.length;
    }

    let nextIndex;

    do {
      nextIndex = Math.floor(Math.random() * tracks.length);
    } while (nextIndex === currentTrack);

    return nextIndex;
  }


  previousTrack.addEventListener("click", () => {
    if (playlistAudio.currentTime > 3) {
      playlistAudio.currentTime = 0;
      return;
    }

    loadTrack(currentTrack - 1, true);
  });


  nextTrackButton.addEventListener("click", () => {
    loadTrack(getNextTrackIndex(), true);
  });


  playPauseButton.addEventListener("click", async () => {
    if (playlistAudio.paused) {
      try {
        await playlistAudio.play();
      } catch (error) {
        console.warn("Lagu tidak bisa diputar:", error);
      }
    } else {
      playlistAudio.pause();
    }
  });


  shuffleButton.addEventListener("click", () => {
    shuffleEnabled = !shuffleEnabled;

    shuffleButton.setAttribute(
      "aria-pressed",
      String(shuffleEnabled)
    );
  });


  repeatButton.addEventListener("click", () => {
    repeatEnabled = !repeatEnabled;

    playlistAudio.loop = repeatEnabled;

    repeatButton.setAttribute(
      "aria-pressed",
      String(repeatEnabled)
    );
  });


  volumeBar.addEventListener("input", () => {
    playlistAudio.volume = Number(volumeBar.value);
  });

  playlistAudio.volume = Number(volumeBar.value);


  playlistAudio.addEventListener("timeupdate", () => {
    if (
      !Number.isFinite(playlistAudio.duration) ||
      playlistAudio.duration <= 0
    ) {
      return;
    }

    progressBar.value =
      (playlistAudio.currentTime / playlistAudio.duration) * 100;

    currentTime.textContent =
      formatTime(playlistAudio.currentTime);
  });


  playlistAudio.addEventListener("loadedmetadata", () => {
    duration.textContent =
      formatTime(playlistAudio.duration);
  });


  progressBar.addEventListener("input", () => {
    if (
      !Number.isFinite(playlistAudio.duration) ||
      playlistAudio.duration <= 0
    ) {
      return;
    }

    playlistAudio.currentTime =
      (Number(progressBar.value) / 100) * playlistAudio.duration;
  });


  playlistAudio.addEventListener("play", () => {
    playPauseButton.textContent = "Ⅱ";

    playPauseButton.setAttribute(
      "aria-label",
      "Pause"
    );
  });


  playlistAudio.addEventListener("pause", () => {
    playPauseButton.textContent = "▶";

    playPauseButton.setAttribute(
      "aria-label",
      "Play"
    );
  });


  playlistAudio.addEventListener("ended", () => {
    if (!repeatEnabled) {
      loadTrack(getNextTrackIndex(), true);
    }
  });


  // =========================
  // KEYBOARD SHORTCUTS
  // =========================

  document.addEventListener("keydown", (event) => {
    const target = event.target;

    const isTyping = target.matches(
      "input, select, textarea"
    );

    if (isTyping) return;

    if (event.key === "ArrowRight") {
      showScreen(
        Math.min(currentScreen + 1, screens.length - 1)
      );
    }

    if (event.key === "ArrowLeft") {
      showScreen(
        Math.max(currentScreen - 1, 0)
      );
    }

    if (event.key === "Escape") {
      closeGallery();
    }
  });


  // =========================
  // INITIAL STATE
  // =========================

  updateTrackCard();
  loadTrack(0);
  showScreen(0);

});