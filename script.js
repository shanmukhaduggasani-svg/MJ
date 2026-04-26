/* ===================================================
   MICHAEL JACKSON — KING OF POP  |  script.js
   =================================================== */

/* ─── CUSTOM CURSOR ─── */
var cursor    = document.getElementById('cursor');
var cursorDot = document.getElementById('cursor-dot');

document.addEventListener('mousemove', function (e) {
  cursor.style.left    = e.clientX + 'px';
  cursor.style.top     = e.clientY + 'px';
  cursorDot.style.left = e.clientX + 'px';
  cursorDot.style.top  = e.clientY + 'px';
});

/* ─── SPARKLES ─── */
function createSparkle() {
  var el = document.createElement('div');
  el.className = 'sparkle';
  el.style.left              = Math.random() * 100 + '%';
  el.style.top               = (Math.random() * 60 + 20) + '%';
  el.style.animationDelay    = Math.random() * 3 + 's';
  el.style.animationDuration = (3 + Math.random() * 3) + 's';
  document.getElementById('sparkles').appendChild(el);
  setTimeout(function () { el.remove(); }, 6000);
}
setInterval(createSparkle, 350);

/* ─── SECTION SWITCHING ─── */
function showSection(name) {
  var hero = document.getElementById('hero');
  hero.style.display = (name === 'hero') ? 'flex' : 'none';

  document.querySelectorAll('section').forEach(function (s) {
    s.classList.remove('active');
    s.style.display = 'none';
  });

  var ss = document.getElementById('slideshow-section');
  ss.classList.remove('active');
  ss.style.display = 'none';

  document.querySelectorAll('nav a').forEach(function (a) {
    a.classList.remove('active-nav');
  });

  var navLink = document.getElementById('nav-' + name);
  if (navLink) navLink.classList.add('active-nav');

  if (name === 'hero') return;

  if (name === 'slideshow') {
    ss.style.display = 'flex';
    ss.classList.add('active');
    window.scrollTo(0, 0);
    return;
  }

  if (name === 'moonwalk') {
    var moonSec = document.getElementById('moonwalk-section');
    moonSec.style.display = 'flex';
    moonSec.classList.add('active');
    window.scrollTo(0, 0);
    setTimeout(showHeeHee, 90000);
    return;
  }

  var sec = document.getElementById(name + '-section');
  if (sec) {
    sec.style.display = 'block';
    sec.classList.add('active');
    window.scrollTo(0, 0);
  }
}

/* ─── HEE HEE EASTER EGG ─── */
function showHeeHee() {
  var hh = document.getElementById('heehee-display');
  hh.style.display = 'block';
  setTimeout(function () { hh.classList.add('visible'); }, 100);
  for (var i = 0; i < 60; i++) {
    (function (delay) {
      setTimeout(function () {
        var s = document.createElement('div');
        s.style.cssText =
          'position:fixed;' +
          'left:' + (Math.random() * 100) + 'vw;' +
          'top:'  + (Math.random() * 100) + 'vh;' +
          'width:'  + (2 + Math.random() * 4) + 'px;' +
          'height:' + (2 + Math.random() * 4) + 'px;' +
          'background:#D4AF37;border-radius:50%;' +
          'pointer-events:none;z-index:1000;' +
          'animation:sparkle-float 3s ease-out forwards';
        document.body.appendChild(s);
        setTimeout(function () { s.remove(); }, 3000);
      }, delay);
    })(i * 80);
  }
}

/* ─── SLIDESHOW DATA ─── */
var slides = [
  {
    era:     'Gary, Indiana · 1958–1964',
    title:   'The Boy Who Was Born <em>Different</em>',
    img:     'images/hero/mj-1988.jpg',
    imgPos:  'top center',
    quote:   'From a tiny house on Jackson Street in Gary, Indiana, a child emerged whose gift was so overwhelming it would eventually consume and define an entire era of popular music.',
    caption: 'Gary, Indiana — The Beginning · 1958'
  },
  {
    era:     'Motown Records · 1969–1975',
    title:   '<em>Jackson 5</em> — Four #1 Singles',
    img:     'images/slideshow/slide-2-jackson5.jpg',
    imgPos:  'top center',
    quote:   '"I Want You Back", "ABC", "The Love You Save", "I\'ll Be There" — four consecutive #1 hits. No group in Motown history had ever done it. Michael was eleven years old.',
    caption: 'Motown Era · 1969–1971'
  },
  {
    era:     'Off the Wall · 1979',
    title:   'The Night Michael Jackson <em>Became a Man</em>',
    img:     'images/slideshow/slide-3-offthewall.jpg',
    imgPos:  'center 20%',
    quote:   'Off the Wall was Michael\'s declaration of artistic independence — four Top 10 singles, and a sound so singular that it announced a new era before anyone knew what to call it.',
    caption: 'Off the Wall · Columbia Records · 1979'
  },
  {
    era:     'Thriller Era · 1982–1984',
    title:   '<em>Thriller</em> — The Album That Changed Everything',
    img:     'images/slideshow/slide-4-thriller.jpg',
    imgPos:  'center 30%',
    quote:   '70 million copies sold. Seven Top 10 singles. Eight Grammy Awards in a single night. The best-selling album in the history of recorded music — a record that has never been broken.',
    caption: 'Thriller · Epic Records · 1982'
  },
  {
    era:     'Motown 25 · May 16, 1983',
    title:   'The Night the <em>Moonwalk</em> Was Born',
    img:     'images/slideshow/slide-5-moonwalk.jpg',
    imgPos:  'top center',
    quote:   '47 million viewers watched Michael glide backwards across the stage. Fred Astaire called the next morning. The world would never be the same. No single moment in television history has produced more cultural aftershock.',
    caption: 'Motown 25 · NBC Television · May 16, 1983'
  },
  {
    era:     'Bad World Tour · 1987–1989',
    title:   'The <em>Bad</em> Tour — Largest Concert Attendance in History',
    img:     'images/slideshow/slide-6-badtour.jpg',
    imgPos:  'center 10%',
    quote:   '4.4 million attendees across 123 shows — the highest-attended concert tour in history at the time. Michael performed for sold-out stadiums on every inhabited continent.',
    caption: 'Bad World Tour · 1987–1989'
  },
  {
    era:     'Dangerous Era · 1991–1993',
    title:   '<em>Black or White</em> — A Global Event',
    img:     'images/slideshow/slide-7-blackorwhite.jpg',
    imgPos:  'center 25%',
    quote:   '500 million viewers watched the premiere of Black or White simultaneously in 27 countries — the largest simultaneous entertainment broadcast the world had ever seen.',
    caption: 'Dangerous Era · Epic Records · 1991'
  },
  {
    era:     'This Is It · 2009',
    title:   'The Final Curtain — <em>This Is It</em>',
    img:     'images/slideshow/slide-8-thisisit.jpg',
    imgPos:  'center',
    quote:   'On June 25, 2009, Michael Jackson died at 50. Those who had watched his final rehearsals at the Staples Center described him as luminous, in complete command, ready. The world lost him at the moment he was coming back.',
    caption: 'This Is It · O2 Arena London · 2009'
  }
];

var currentSlide   = 0;
var slideTimer     = null;
var SLIDE_DURATION = 7000;

function buildSlideshow() {
  var main   = document.getElementById('slideMain');
  var thumbs = document.getElementById('slideThumbs');
  var prog   = document.getElementById('slideProgress');
  main.innerHTML   = '';
  thumbs.innerHTML = '';
  prog.innerHTML   = '';

  slides.forEach(function (sl, i) {
    var frame = document.createElement('div');
    frame.className = 'slide-frame' + (i === 0 ? ' visible' : '');
    frame.id = 'slide-' + i;
    frame.innerHTML =
      '<div class="slide-photo">' +
        '<img src="' + sl.img + '" alt="' + sl.caption +
          '" style="object-position:' + sl.imgPos + '" loading="lazy"/>' +
      '</div>' +
      '<div class="slide-info">' +
        '<div class="slide-era">'     + sl.era     + '</div>' +
        '<div class="slide-title">'   + sl.title   + '</div>' +
        '<div class="slide-quote">'   + sl.quote   + '</div>' +
        '<div class="slide-caption">' + sl.caption + '</div>' +
      '</div>' +
      '<div class="slide-number">' +
        String(i + 1).padStart(2, '0') + ' / ' +
        String(slides.length).padStart(2, '0') +
      '</div>';
    main.appendChild(frame);

    var th = document.createElement('div');
    th.className = 'thumb' + (i === 0 ? ' active' : '');
    th.id = 'thumb-' + i;
    th.onclick = (function (idx) { return function () { goToSlide(idx); }; })(i);
    th.innerHTML = '<img src="' + sl.img +
      '" alt="" style="object-position:' + sl.imgPos + '"/>';
    thumbs.appendChild(th);

    var dot = document.createElement('div');
    dot.className = 'prog-dot' + (i === 0 ? ' active' : '');
    dot.id = 'dot-' + i;
    dot.style.setProperty('--duration', (SLIDE_DURATION / 1000) + 's');
    dot.onclick = (function (idx) { return function () { goToSlide(idx); }; })(i);
    prog.appendChild(dot);
  });

  startTimer();
}

function goToSlide(idx) {
  clearTimeout(slideTimer);
  document.getElementById('slide-' + currentSlide).classList.remove('visible');
  document.getElementById('thumb-' + currentSlide).classList.remove('active');

  var oldDot   = document.getElementById('dot-' + currentSlide);
  oldDot.classList.remove('active');
  var freshOld = oldDot.cloneNode(true);
  oldDot.parentNode.replaceChild(freshOld, oldDot);

  currentSlide = ((idx % slides.length) + slides.length) % slides.length;

  document.getElementById('slide-' + currentSlide).classList.add('visible');
  document.getElementById('thumb-' + currentSlide).classList.add('active');
  document.getElementById('thumb-' + currentSlide).scrollIntoView({
    block: 'nearest', inline: 'center', behavior: 'smooth'
  });

  var newDot = document.getElementById('dot-' + currentSlide);
  newDot.classList.add('active');
  newDot.style.setProperty('--duration', (SLIDE_DURATION / 1000) + 's');
  var clone = newDot.cloneNode(true);
  newDot.parentNode.replaceChild(clone, newDot);
  clone.classList.add('active');

  startTimer();
}

function changeSlide(dir) { goToSlide(currentSlide + dir); }

function startTimer() {
  clearTimeout(slideTimer);
  slideTimer = setTimeout(function () { changeSlide(1); }, SLIDE_DURATION);
}

/* ===================================================================
   ALBUMS DATA
   -------------------------------------------------------------------
   TO ADD YOUR MP3 FILES:
   1. Create an  audio/  folder inside mj-tribute/ (next to index.html)
   2. Place your .mp3 files in it, named exactly as shown below
      e.g.  mj-tribute/audio/billie-jean.mp3
   3. Each audio[N] matches songs[N] — same position = same track
   4. Missing file?  Use ''  as placeholder — player falls back
      to spinning animation without crashing
   =================================================================== */

var albums = [

  /* ── ALBUM 1 ── Got to Be There (1972) — 6 tracks ── */
  {
    year: 1972,
    name: 'Got to Be There',
    songs: [
      'Got to Be There',                    /* 01 */
      "Rockin' Robin",                      /* 02 */
      'I Wanna Be Where You Are',           /* 03 */
      "Girl Don't Take Your Love From Me",  /* 04 */
      'In Our Small Way',                   /* 05 */
      'Got to Be There (Reprise)'           /* 06 */
    ],
    audio: [
      'got.mp3',           /* 01 */
      'rock.mp3',              /* 02 */
      'wannabe.mp3',  /* 03 */
      'girl.mp3',  /* 04 */
      'audio/in-our-small-way.mp3',          /* 05 */
      'audio/got-to-be-there-reprise.mp3'    /* 06 */
    ]
  },

  /* ── ALBUM 2 ── Off the Wall (1979) — 9 tracks ── */
  {
    year: 1979,
    name: 'Off the Wall',
    songs: [
      "Don't Stop 'Til You Get Enough",  /* 01 */
      'Rock with You',                   /* 02 */
      'Working Day and Night',           /* 03 */
      'Get on the Floor',               /* 04 */
      'Off the Wall',                   /* 05 */
      'Girlfriend',                     /* 06 */
      "She's Out of My Life",           /* 07 */
      "I Can't Help It",                /* 08 */
      "It's the Falling in Love"        /* 09 */
    ],
    audio: [
      'dont.mp3',  /* 01 */
      'with.mp3',                 /* 02 */
      'audio/working-day-and-night.mp3',          /* 03 */
      'get.mp3',               /* 04 */
      'off.mp3',                   /* 05 */
      'girlfriend.mp3',                     /* 06 */
      'out.mp3',            /* 07 */
      'help.mp3',                 /* 08 */
      'fall.mp3'         /* 09 */
    ]
  },

  /* ── ALBUM 3 ── Thriller (1982) — 9 tracks ── */
  {
    year: 1982,
    name: 'Thriller',
    songs: [
      "Wanna Be Startin' Somethin'",  /* 01 */
      'Baby Be Mine',                 /* 02 */
      'The Girl Is Mine',             /* 03 */
      'Thriller',                     /* 04 */
      'Beat It',                      /* 05 */
      'Billie Jean',                  /* 06 */
      'Human Nature',                 /* 07 */
      'P.Y.T.',                       /* 08 */
      'The Lady in My Life'           /* 09 */
    ],
    audio: [
      'wanna.mp3',  /* 01 */
      'baby.mp3',               /* 02 */
      'mine.mp3',           /* 03 */
      'thriller.mp3',                   /* 04 */
      'Beatit.mp3',                    /* 05 */
      'Billie Jean_320k.mp3',                /* 06 */
      'human.mp3',               /* 07 */
      'pyt.mp3',                        /* 08 */
      'lady.mp3'         /* 09 */
    ]
  },

  /* ── ALBUM 4 ── Bad (1987) — 10 tracks ── */
  {
    year: 1987, 
    name: 'Bad',
    songs: [
      'Bad',                           /* 01 */
      'The Way You Make Me Feel',      /* 02 */
      'Speed Demon',                   /* 03 */
      'Liberian Girl',                 /* 04 */
      'Just Good Friends',             /* 05 */
      'Another Part of Me',            /* 06 */
      'Man in the Mirror',             /* 07 */
      "I Just Can't Stop Loving You",  /* 08 */
      'Dirty Diana',                   /* 09 */
      'Smooth Criminal'                /* 10 */
    ],
    audio: [
      'Bad.mp3',                           /* 01 */
      'way.mp3',      /* 02 */
      'speed.mp3',                   /* 03 */
      'lib.mp3',                 /* 04 */
      'audio/just-good-friends.mp3',             /* 05 */
      'audio/another-part-of-me.mp3',            /* 06 */
      'audio/man-in-the-mirror.mp3',             /* 07 */
      'audio/i-just-cant-stop-loving-you.mp3',   /* 08 */
      'audio/dirty-diana.mp3',                   /* 09 */
      'audio/smooth-criminal.mp3'                /* 10 */
    ]
  },

  /* ── ALBUM 5 ── Dangerous (1991) — 11 tracks ── */
  {
    year: 1991,
    name: 'Dangerous',
    songs: [
      'Jam',                       /* 01 */
      'Why You Wanna Trip on Me',  /* 02 */
      'In the Closet',             /* 03 */
      'She Drives Me Wild',        /* 04 */
      'Remember the Time',         /* 05 */
      "Can't Let Her Get Away",    /* 06 */
      'Heal the World',            /* 07 */
      'Black or White',            /* 08 */
      'Who Is It',                 /* 09 */
      'Give in to Me',             /* 10 */
      'Will You Be There'          /* 11 */
    ],
    audio: [
      'audio/jam.mp3',                       /* 01 */
      'audio/why-you-wanna-trip-on-me.mp3',  /* 02 */
      'audio/in-the-closet.mp3',             /* 03 */
      'audio/she-drives-me-wild.mp3',        /* 04 */
      'audio/remember-the-time.mp3',         /* 05 */
      'audio/cant-let-her-get-away.mp3',     /* 06 */
      'audio/heal-the-world.mp3',            /* 07 */
      'audio/black-or-white.mp3',            /* 08 */
      'audio/who-is-it.mp3',                 /* 09 */
      'audio/give-in-to-me.mp3',             /* 10 */
      'audio/will-you-be-there.mp3'          /* 11 */
    ]
  },

  /* ── ALBUM 6 ── HIStory (1995) — 11 tracks ── */
  {
    year: 1995,
    name: 'HIStory',
    songs: [
      'Scream',                    /* 01 */
      "They Don't Care About Us",  /* 02 */
      'Stranger in Moscow',        /* 03 */
      'This Time Around',          /* 04 */
      'Earth Song',                /* 05 */
      'D.S.',                      /* 06 */
      'Money',                     /* 07 */
      'Come Together',             /* 08 */
      'You Are Not Alone',         /* 09 */
      'Childhood',                 /* 10 */
      'Tabloid Junkie'             /* 11 */
    ],
    audio: [
      'audio/scream.mp3',                   /* 01 */
      'audio/they-dont-care-about-us.mp3',  /* 02 */
      'audio/stranger-in-moscow.mp3',       /* 03 */
      'audio/this-time-around.mp3',         /* 04 */
      'audio/earth-song.mp3',               /* 05 */
      'audio/ds.mp3',                       /* 06 */
      'audio/money.mp3',                    /* 07 */
      'audio/come-together.mp3',            /* 08 */
      'audio/you-are-not-alone.mp3',        /* 09 */
      'audio/childhood.mp3',                /* 10 */
      'audio/tabloid-junkie.mp3'            /* 11 */
    ]
  },

  /* ── ALBUM 7 ── Invincible (2001) — 11 tracks ── */
  {
    year: 2001,
    name: 'Invincible',
    songs: [
      'Unbreakable',      /* 01 */
      'Heartbreaker',     /* 02 */
      'Invincible',       /* 03 */
      'Break of Dawn',    /* 04 */
      'Heaven Can Wait',  /* 05 */
      'You Rock My World',/* 06 */
      'Butterflies',      /* 07 */
      'Speechless',       /* 08 */
      '2000 Watts',       /* 09 */
      'You Are My Life',  /* 10 */
      'Privacy'           /* 11 */
    ],
    audio: [
      'audio/unbreakable.mp3',        /* 01 */
      'audio/heartbreaker.mp3',       /* 02 */
      'audio/invincible.mp3',         /* 03 */
      'audio/break-of-dawn.mp3',      /* 04 */
      'audio/heaven-can-wait.mp3',    /* 05 */
      'audio/you-rock-my-world.mp3',  /* 06 */
      'audio/butterflies.mp3',        /* 07 */
      'audio/speechless.mp3',         /* 08 */
      'audio/2000-watts.mp3',         /* 09 */
      'audio/you-are-my-life.mp3',    /* 10 */
      'audio/privacy.mp3'             /* 11 */
    ]
  }

]; /* ── end albums[] ── */

/* ─── PLAYER STATE ─── */
var currentAlbumIdx = 0;
var currentSongIdx  = 0;
var isPlaying       = false;
var playInterval    = null;
var elapsed         = 0;
var FAKE_DURATION   = 210; /* seconds — only used when no mp3 exists */

/* ─── BUILD THE SONGS GRID ─── */
function buildSongsGrid() {
  var grid = document.getElementById('songsGrid');
  grid.innerHTML = '';

  albums.forEach(function (album, ai) {
    var block = document.createElement('div');
    block.className = 'album-block';

    var songsHTML = album.songs.map(function (song, si) {
      return (
        '<li id="song-' + ai + '-' + si +
          '" onclick="playSong(' + ai + ',' + si + ')">' +
          '<span class="song-num">' +
            String(si + 1).padStart(2, '0') +
          '</span>' +
          song +
        '</li>'
      );
    }).join('');

    block.innerHTML =
      '<div class="album-year">' + album.year + '</div>' +
      '<div class="album-name">' + album.name + '</div>' +
      '<ul class="album-songs">' + songsHTML  + '</ul>';

    grid.appendChild(block);
  });
}

/* ─── PLAY A SONG ─── */
function playSong(ai, si) {
  var audioEl  = document.getElementById('audioPlayer');
  var filePath = albums[ai].audio && albums[ai].audio[si];

  /* Highlight the clicked row, clear all others */
  document.querySelectorAll('.album-songs li').forEach(function (el) {
    el.classList.remove('active-song');
  });
  var songEl = document.getElementById('song-' + ai + '-' + si);
  if (songEl) songEl.classList.add('active-song');

  currentAlbumIdx = ai;
  currentSongIdx  = si;
  document.getElementById('songDisplay').textContent = albums[ai].songs[si];

  if (filePath) {
    /* ── Real mp3 file found ── */
    audioEl.src = filePath;
    audioEl.load();
    audioEl.play().catch(function (err) {
      /* Browser autoplay policy blocked it — still spin visually */
      console.warn('Audio play blocked by browser policy:', err);
    });
    isPlaying = true;
    document.getElementById('vinylDisc').classList.add('spinning');
    document.getElementById('playBtn').innerHTML = '&#9646;&#9646;';
    clearInterval(playInterval);
    elapsed = 0;
  } else {
    /* ── No file yet — animated fake timer fallback ── */
    startFakePlay();
  }
}

/* ─── FAKE TIMER (when no mp3 path is provided) ─── */
function startFakePlay() {
  isPlaying = true;
  document.getElementById('vinylDisc').classList.add('spinning');
  document.getElementById('playBtn').innerHTML = '&#9646;&#9646;';
  elapsed = 0;
  clearInterval(playInterval);
  playInterval = setInterval(function () {
    elapsed++;
    if (elapsed >= FAKE_DURATION) nextSong();
    updateFakeProgress();
  }, 1000);
}

function updateFakeProgress() {
  document.getElementById('progressFill').style.width =
    (elapsed / FAKE_DURATION * 100) + '%';
  document.getElementById('currentTime').textContent = formatTime(elapsed);
  document.getElementById('totalTime').textContent   = formatTime(FAKE_DURATION);
}

/* ─── TIME FORMATTER ─── */
function formatTime(seconds) {
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
}

/* ─── TOGGLE PLAY / PAUSE ─── */
function togglePlay() {
  var audioEl = document.getElementById('audioPlayer');

  if (document.getElementById('songDisplay').textContent === '— Select a track —') {
    playSong(0, 0);
    return;
  }

  if (isPlaying) {
    /* PAUSE */
    audioEl.pause();
    isPlaying = false;
    clearInterval(playInterval);
    document.getElementById('vinylDisc').classList.remove('spinning');
    document.getElementById('playBtn').innerHTML = '&#9654;';
  } else {
    /* RESUME */
    if (audioEl.src && audioEl.src !== window.location.href) {
      audioEl.play().catch(function (err) { console.warn(err); });
      isPlaying = true;
      document.getElementById('vinylDisc').classList.add('spinning');
      document.getElementById('playBtn').innerHTML = '&#9646;&#9646;';
    } else {
      startFakePlay();
    }
  }
}

/* ─── STOP ─── */
function stopSong() {
  var audioEl = document.getElementById('audioPlayer');
  audioEl.pause();
  audioEl.currentTime = 0;
  isPlaying = false;
  clearInterval(playInterval);
  elapsed = 0;
  document.getElementById('vinylDisc').classList.remove('spinning');
  document.getElementById('playBtn').innerHTML = '&#9654;';
  document.getElementById('progressFill').style.width = '0%';
  document.getElementById('currentTime').textContent  = '0:00';
  document.getElementById('totalTime').textContent    = '0:00';
}

/* ─── NEXT / PREV ─── */
function nextSong() {
  var si = currentSongIdx + 1;
  var ai = currentAlbumIdx;
  if (si >= albums[ai].songs.length) { si = 0; ai = (ai + 1) % albums.length; }
  playSong(ai, si);
}

function prevSong() {
  var si = currentSongIdx - 1;
  var ai = currentAlbumIdx;
  if (si < 0) {
    ai = (ai - 1 + albums.length) % albums.length;
    si = albums[ai].songs.length - 1;
  }
  playSong(ai, si);
}

/* ─── REAL-TIME PROGRESS BAR (driven by <audio> element) ─── */
(function attachAudioListeners() {
  var audioEl = document.getElementById('audioPlayer');

  /* Sync progress bar + timestamps as song plays */
  audioEl.addEventListener('timeupdate', function () {
    if (!audioEl.duration) return;
    var pct = (audioEl.currentTime / audioEl.duration) * 100;
    document.getElementById('progressFill').style.width = pct + '%';
    document.getElementById('currentTime').textContent  =
      formatTime(Math.floor(audioEl.currentTime));
    document.getElementById('totalTime').textContent    =
      formatTime(Math.floor(audioEl.duration));
  });

  /* Auto-advance to next track when current one ends */
  audioEl.addEventListener('ended', function () {
    nextSong();
  });

  /* Graceful fallback if the file is missing or unplayable */
  audioEl.addEventListener('error', function () {
    var path = albums[currentAlbumIdx] &&
               albums[currentAlbumIdx].audio &&
               albums[currentAlbumIdx].audio[currentSongIdx];
    console.warn('Audio file not found or unplayable:', path || '(unknown)');
    startFakePlay();
  });
})();

/* ─── INITIALISE ─── */
(function init() {
  document.getElementById('hero').style.display = 'flex';

  document.querySelectorAll('section').forEach(function (s) {
    s.style.display = 'none';
  });
  document.getElementById('slideshow-section').style.display = 'none';

  document.getElementById('nav-hero').classList.add('active-nav');

  buildSlideshow();
  buildSongsGrid();
})();