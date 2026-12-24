document.addEventListener('DOMContentLoaded', () => {
  // --- 1. PANTALLAS Y CARGA ---
  const introScreen = document.getElementById('introScreen');
  const introLogo = document.getElementById('introLogo');
  const introLoaderWrap = document.getElementById('introLoaderWrap');
  const skipIntroBtn = document.getElementById('skipIntroBtn');

  const loadingScreen = document.getElementById('loadingScreen');
  const loadingLabel = document.getElementById('loadingLabel');

  const profilesScreen = document.getElementById('profilesScreen');
  const profileNosotros = document.getElementById('profileNosotros');
  const profileOtros = document.getElementById('profileOtros');
  const profilesMsg = document.getElementById('profilesMsg');

  const browseScreen = document.getElementById('browseScreen');
  const browseRows = document.getElementById('browseRows');
  const browseToast = document.getElementById('browseToast');
  const browseProfileBtn = document.getElementById('browseProfileBtn');
  const browseOceanBtn = document.getElementById('browseOceanBtn');

  const appShell = document.getElementById('appShell');
  const backToBrowseBtn = document.getElementById('backToBrowseBtn');
  const switchProfileBtn = document.getElementById('switchProfileBtn');

  let introFinished = false;
  let loadTimer = null;

  function runLoader(label, duration, callback) {
    clearTimeout(loadTimer);
    loadingLabel.textContent = label;
    loadingScreen.classList.remove('hidden');
    loadTimer = setTimeout(() => {
      loadingScreen.classList.add('hidden');
      callback();
    }, duration);
  }

  function goToProfiles() {
    if (introFinished) return;
    introFinished = true;
    clearTimeout(loaderTimer);
    clearTimeout(doneTimer);
    introScreen.classList.add('hidden');
    profilesScreen.classList.remove('hidden');
  }

  const loaderTimer = setTimeout(() => {
    if (introFinished) return;
    introLogo.classList.add('hide-logo');
    introLoaderWrap.classList.add('visible');
  }, 1350);

  const doneTimer = setTimeout(goToProfiles, 2650);
  skipIntroBtn.addEventListener('click', goToProfiles);

  // Perfiles: solo "Nosotros" lleva a la carga y luego a elegir serie
  profileNosotros.addEventListener('click', () => {
    profilesMsg.textContent = '';
    profilesScreen.classList.add('hidden');
    runLoader('Preparando catálogo...', 1100, () => {
      browseToast.textContent = '';
      browseScreen.classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
  });

  profileOtros.addEventListener('click', () => {
    profileOtros.classList.remove('shake');
    void profileOtros.offsetWidth;
    profileOtros.classList.add('shake');
    profilesMsg.textContent = 'Perfil bloqueado: esta historia es solo para Nosotros 🔒💜';
  });

  switchProfileBtn.addEventListener('click', () => {
    appShell.classList.add('hidden');
    browseScreen.classList.add('hidden');
    profilesMsg.textContent = '';
    profilesScreen.classList.remove('hidden');
  });

  browseProfileBtn.addEventListener('click', () => {
    browseScreen.classList.add('hidden');
    profilesMsg.textContent = '';
    profilesScreen.classList.remove('hidden');
  });

  backToBrowseBtn.addEventListener('click', () => {
    appShell.classList.add('hidden');
    runLoader('Volviendo a series...', 750, () => {
      browseToast.textContent = '';
      browseScreen.classList.remove('hidden');
    });
  });

  // --- 2. ACTIVAR IMÁGENES DESDE data-img EN index.html ---
  document.querySelectorAll('#browseRows .show-card').forEach((card) => {
    const imgSrc = (card.dataset.img || '').trim();
    const bgStyle = card.style.getPropertyValue('--card-bg') || 'linear-gradient(135deg, #1f2937, #0f172a)';
    const title = card.dataset.title || 'Serie';
    const unlocked = card.dataset.unlocked === 'true';

    const bgEl = document.createElement('div');
    bgEl.className = 'show-bg';
    bgEl.style.background = bgStyle;
    card.prepend(bgEl);

    if (imgSrc) {
      const imgEl = document.createElement('img');
      imgEl.className = 'show-img';
      imgEl.src = imgSrc;
      imgEl.alt = title;
      imgEl.loading = 'lazy';
      imgEl.addEventListener('error', () => imgEl.remove());
      card.insertBefore(imgEl, bgEl.nextSibling);
    }

    card.addEventListener('click', () => {
      if (unlocked) {
        browseToast.textContent = '';
        browseScreen.classList.add('hidden');
        runLoader('Abriendo Nuestra Historia...', 1000, () => {
          appShell.classList.remove('hidden');
          window.scrollTo({ top: 0, behavior: 'instant' });
        });
      } else {
        card.classList.remove('shake');
        void card.offsetWidth;
        card.classList.add('shake');
        browseToast.textContent = `"${title}" no está disponible. Solo puedes entrar a NUESTRA HISTORIA (la del medio) ❤️`;
      }
    });
  });

  // --- 3. CATÁLOGO DE 18 CAPÍTULOS ---
  const episodes = [
    { id: 'ep-1',  title: 'El Primer Capítulo', duration: '24 min', emoji: '🎬', mediaType: 'image', mediaSrc: 'imagenes/cap1.jpg', desc: 'Cuando una salida a almorzar se convirtió en mucho más.' },
    { id: 'ep-2',  title: 'El primer mes', duration: '28 min', emoji: '☕', mediaType: 'video', mediaSrc: 'imagenes/cap2.mp4', desc: 'Nervios, risas y ganas de que el tiempo fuera más lento.' },
    { id: 'ep-3',  title: 'Escapadas en la academia', duration: '19 min', emoji: '😂', mediaType: 'video', mediaSrc: 'imagenes/cap3.mp4', desc: 'Cuando hacía mucho apoyo pero solo a ti.' },
    { id: 'ep-4',  title: 'Salida al cine', duration: '35 min', emoji: '🎧', mediaType: 'image', mediaSrc: 'imagenes/cap4.jpg', desc: 'Festejamos nuestro aniversario.' },
    { id: 'ep-5',  title: 'Noche de tiktok', duration: '42 min', emoji: '🍿', mediaType: 'video', mediaSrc: 'imagenes/cap5.mp4', desc: 'Grabando nuestro primer tiktok juntos.' },
    { id: 'ep-6',  title: 'Baile innolvidable', duration: '26 min', emoji: '🤍', mediaType: 'image', mediaSrc: 'imagenes/cap6.jpg', desc: 'Una bonita experiencia siempre a tu lado.' },
    { id: 'ep-7',  title: 'Nuestro primer San Valentín', duration: '33 min', emoji: '💜', mediaType: 'video', mediaSrc: 'imagenes/cap7.mp4', desc: 'Salimos por san valentín a comer comida coreana.' },
    { id: 'ep-8',  title: 'Cena divertida', duration: '15 min', emoji: '📸', mediaType: 'video', mediaSrc: 'imagenes/cap8.mp4', desc: 'Nuestro tiktok en la cena de despedida, lo mejor de la noche.' },
    { id: 'ep-9',  title: 'Modo Borahae 💜', duration: '22 min', emoji: '🍕', mediaType: 'image', mediaSrc: 'imagenes/cap9.jpg', desc: 'Me encanto acompañarte a ver a tus artistas favoritos y quedarme sordo mi amor.' },
    { id: 'ep-10', title: 'Ideas de fotos en pareja', duration: '48 min', emoji: '🌙', mediaType: 'image', mediaSrc: 'imagenes/cap10.jpg', desc: 'Buscando la foto perfecta contigo amor.' },
    { id: 'ep-11', title: 'Ideas de fotos en pareja (2)', duration: '21 min', emoji: '✨', mediaType: 'image', mediaSrc: 'imagenes/cap11.jpg', desc: 'Otra fotito de nosotros en el parque.' },
    { id: 'ep-12', title: 'Nuestro primer año', duration: '30 min', emoji: '🌸', mediaType: 'image', mediaSrc: 'imagenes/cap12.jpg', desc: 'El momento en que sentí que esto era de película.' },
    { id: 'ep-13', title: 'Visita a la virgen', duration: '25 min', emoji: '🤣', mediaType: 'video', mediaSrc: 'imagenes/cap13.mp4', desc: 'Porque contigo todo se vuelve más ligero aunque caminemos mucho.' },
    { id: 'ep-14', title: 'El Abrazo que Recarga', duration: '18 min', emoji: '🫂', mediaType: 'image', mediaSrc: 'imagenes/cap14.jpg', desc: 'Mi lugar seguro favorito en todo el año.' },
    { id: 'ep-15', title: 'Aventura Improvisada', duration: '37 min', emoji: '🚗', mediaType: 'image', mediaSrc: 'imagenes/cap15.jpg', desc: 'Sin mucho plan, pero con la mejor compañía.' },
    { id: 'ep-16', title: 'Casi Final de Año', duration: '29 min', emoji: '🎄', mediaType: 'image', mediaSrc: 'imagenes/cap16.jpg', desc: 'Gracias por visitarme en mi cumpleaños amor no sabes cuanto lo valoro.' },
    { id: 'ep-17', title: 'Salida en el malecón', duration: '32 min', emoji: '🥂', mediaType: 'video', mediaSrc: 'imagenes/cap17.mp4', desc: 'Un hermoso atardecer con la persona que más amo en este mundo.' },
    { id: 'ep-18', title: 'Feliz Navidad, Mi Amor', duration: 'Final de Temp.', emoji: '🎁', mediaType: 'image', mediaSrc: 'imagenes/cap18.jpg', desc: 'Gracias por este 2026 increíble. Desliza abajo para ver tus vales.' }
  ].map((ep, i) => ({
    ...ep,
    type: 'ep',
    epNumber: i + 1,
    tag: `CAPÍTULO ${String(i + 1).padStart(2, '0')} / 18`
  }));

  const specials = [
    { id: 'vale-cena', type: 'val', tag: 'ESPECIAL • VALE 01', title: 'Abrazos y besos', duration: 'Sin vencimiento', emoji: '🥰', mediaType: '', mediaSrc: '', desc: 'Tú eliges cuantos besos y abrazos; yo me encargo de todo.' },
    { id: 'vale-maraton', type: 'val', tag: 'ESPECIAL • VALE 02', title: 'Ir a disfrutar de la comida coreana', duration: '1 tarde', emoji: '🍽️', mediaType: '', mediaSrc: '', desc: 'Una tarde solo tu y yo, la mejor compañía.' },
    { id: 'vale-fotos', type: 'val', tag: 'ESPECIAL • VALE 03', title: 'Sesión de Fotos & Paseo', duration: '1 tarde', emoji: '📸', mediaType: '', mediaSrc: '', desc: 'Caminata sin prisa para sacar las fotos que quieras.' },
    { id: 'vale-comodin', type: 'val', tag: 'ESPECIAL • VALE 04', title: 'Pedido a tu elección', duration: '1 deseo', emoji: '🎁', mediaType: '', mediaSrc: '', desc: 'Un plan que tu quieras hacer conmigo.' }
  ];

  const reasons = [
    'Tu forma de emocionarte por los detalles pequeños.',
    'Cómo haces que cualquier espera se pase más rápido.',
    'La risa que aparece cuando menos la espero.',
    'Tu indesición para elegir a donde ir.',
    'Que siempre sumas calma cuando el día viene pesado.',
    'Cada recuerdo que ya quedó guardado este año.',
    'Que en cualquier universo volvería a elegirte una y un millón de veces. 💜'
  ];

  const episodesRail = document.getElementById('episodesRail');
  const specialsRail = document.getElementById('specialsRail');
  const reasonsStrip = document.getElementById('reasonsStrip');

  const playerBackdrop = document.getElementById('playerBackdrop');
  const playerClose = document.getElementById('playerClose');
  const playerStage = document.getElementById('playerStage');
  const playerTag = document.getElementById('playerTag');
  const playerDuration = document.getElementById('playerDuration');
  const playerTitle = document.getElementById('playerTitle');
  const playerDesc = document.getElementById('playerDesc');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const redeemBtn = document.getElementById('redeemBtn');

  let activeList = episodes;
  let currentIndex = 0;

  function isRedeemed(id) {
    return localStorage.getItem(id) === 'redeemed';
  }

  function createTile(item, list, index) {
    const tile = document.createElement('article');
    tile.className = 'card-tile';
    const redeemed = item.type === 'val' && isRedeemed(item.id);
    const previewMedia =
      item.mediaType === 'image' && item.mediaSrc
        ? `<img src="${item.mediaSrc}" alt="${item.title}">`
        : item.mediaType === 'video' && item.mediaSrc
          ? `<video src="${item.mediaSrc}" muted preload="metadata" playsinline></video>`
          : '';

    tile.innerHTML = `
      <div class="card-thumb">
        ${previewMedia}
        <span class="card-pill ${redeemed ? 'redeemed' : ''}">
          ${item.type === 'val' ? (redeemed ? '✓ CANJEADO' : 'VALE') : `CAP ${String(item.epNumber).padStart(2, '0')}`}
        </span>
        ${previewMedia ? '' : `<span class="card-emoji">${item.emoji}</span>`}
      </div>
      <div class="card-body">
        <div class="card-title">${item.title}</div>
        <div class="card-sub">${item.desc}</div>
      </div>
    `;
    tile.addEventListener('click', () => openPlayer(list, index));
    return tile;
  }

  function renderRails() {
    episodesRail.innerHTML = '';
    specialsRail.innerHTML = '';
    episodes.forEach((ep, i) => episodesRail.appendChild(createTile(ep, episodes, i)));
    specials.forEach((sp, i) => specialsRail.appendChild(createTile(sp, specials, i)));
  }

  function stopAnyVideo() {
    const v = playerStage.querySelector('video');
    if (v) { v.pause(); v.src = ''; }
  }

  function openPlayer(list, index) {
    stopAnyVideo();
    activeList = list;
    currentIndex = index;
    const item = activeList[currentIndex];

    playerTag.textContent = item.tag;
    playerDuration.textContent = item.duration;
    playerTitle.textContent = item.title;
    playerDesc.textContent = item.desc;
    playerStage.classList.remove('is-vertical', 'has-fallback');

    if (item.mediaType === 'video' && item.mediaSrc) {
      playerStage.innerHTML = `<video id="stageVideo" src="${item.mediaSrc}" controls autoplay playsinline></video>`;
      const v = document.getElementById('stageVideo');
      const checkVideo = () => {
        if (v.videoWidth && v.videoHeight && v.videoHeight > v.videoWidth) {
          playerStage.classList.add('is-vertical');
        }
      };
      v.addEventListener('loadedmetadata', checkVideo, { once: true });
      if (v.readyState >= 1) checkVideo();
    } else if (item.mediaType === 'image' && item.mediaSrc) {
      playerStage.innerHTML = `<img id="stageImg" src="${item.mediaSrc}" alt="${item.title}">`;
      const img = document.getElementById('stageImg');
      const checkImg = () => {
        if (img.naturalWidth && img.naturalHeight && img.naturalHeight > img.naturalWidth) {
          playerStage.classList.add('is-vertical');
        }
      };
      img.addEventListener('load', checkImg, { once: true });
      if (img.complete) checkImg();
    } else {
      playerStage.classList.add('has-fallback');
      playerStage.innerHTML = `
        <div class="stage-fallback">
          <span class="stage-emoji">${item.emoji}</span>
        </div>
      `;
    }

    prevBtn.disabled = currentIndex === 0;
    if (item.type === 'ep') {
      redeemBtn.style.display = 'none';
      nextBtn.textContent = currentIndex < activeList.length - 1 ? `Siguiente: Capítulo ${currentIndex + 2} →` : 'Fin de temporada ✓';
      nextBtn.disabled = currentIndex >= activeList.length - 1;
    } else {
      redeemBtn.style.display = 'inline-block';
      const done = isRedeemed(item.id);
      redeemBtn.textContent = done ? '✓ Vale canjeado' : 'Canjear vale';
      redeemBtn.disabled = done;
      nextBtn.textContent = currentIndex < activeList.length - 1 ? 'Siguiente vale →' : 'Último vale ✓';
      nextBtn.disabled = currentIndex >= activeList.length - 1;
    }

    playerBackdrop.classList.add('open');
    playerBackdrop.setAttribute('aria-hidden', 'false');
  }

  function closePlayer() {
    stopAnyVideo();
    playerBackdrop.classList.remove('open');
    playerBackdrop.setAttribute('aria-hidden', 'true');
  }

  prevBtn.addEventListener('click', () => { if (currentIndex > 0) openPlayer(activeList, currentIndex - 1); });
  nextBtn.addEventListener('click', () => { if (currentIndex < activeList.length - 1) openPlayer(activeList, currentIndex + 1); });

  redeemBtn.addEventListener('click', () => {
    const item = activeList[currentIndex];
    if (item.type !== 'val') return;
    localStorage.setItem(item.id, 'redeemed');
    redeemBtn.textContent = '✓ Vale canjeado';
    redeemBtn.disabled = true;
    renderRails();
  });

  playerClose.addEventListener('click', closePlayer);
  playerBackdrop.addEventListener('click', (e) => { if (e.target === playerBackdrop) closePlayer(); });
  document.addEventListener('keydown', (e) => {
    if (!playerBackdrop.classList.contains('open')) return;
    if (e.key === 'Escape') closePlayer();
    if (e.key === 'ArrowRight' && currentIndex < activeList.length - 1) openPlayer(activeList, currentIndex + 1);
    if (e.key === 'ArrowLeft' && currentIndex > 0) openPlayer(activeList, currentIndex - 1);
  });

  document.getElementById('playHeroBtn').addEventListener('click', () => openPlayer(episodes, 0));
  document.getElementById('jumpCouponsBtn').addEventListener('click', () => {
    document.getElementById('specialsSection').scrollIntoView({ behavior: 'smooth' });
  });

  function toggleTheme() {
    const active = document.body.classList.toggle('borahae-theme');
    const label = active ? '🎬 Modo Streaming' : '💜 Modo Borahae';
    document.getElementById('oceanBtn').textContent = label;
    browseOceanBtn.textContent = label;
  }
  document.getElementById('oceanBtn').addEventListener('click', toggleTheme);
  browseOceanBtn.addEventListener('click', toggleTheme);

  const audioBtn = document.getElementById('audioBtn');
  const ostAudio = document.getElementById('ostAudio');
  let playing = false;
  audioBtn.addEventListener('click', async () => {
    try {
      if (!playing) { await ostAudio.play(); playing = true; audioBtn.textContent = '🎵 OST: On'; }
      else { ostAudio.pause(); playing = false; audioBtn.textContent = '🎵 OST: Off'; }
    } catch { audioBtn.textContent = '🎵 Sin ost.mp3'; }
  });

  reasons.forEach((text, i) => {
    const box = document.createElement('div');
    box.className = 'reason-box';
    box.innerHTML = `<div class="reason-num">0${i + 1}</div><p class="reason-copy">${text}</p>`;
    reasonsStrip.appendChild(box);
  });

  // Nieve
  const canvas = document.getElementById('snow-canvas');
  const ctx = canvas.getContext('2d');
  const flakes = [];
  function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  window.addEventListener('resize', resize);
  resize();
  for (let i = 0; i < 65; i++) {
    flakes.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: Math.random() * 2.4 + 0.8, v: Math.random() * 0.9 + 0.35 });
  }
  function tickSnow() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = document.body.classList.contains('borahae-theme') ? 'rgba(216, 180, 254, 0.55)' : 'rgba(255, 255, 255, 0.45)';
    ctx.beginPath();
    for (const f of flakes) {
      ctx.moveTo(f.x, f.y);
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      f.y += f.v;
      f.x += Math.sin(f.y * 0.01) * 0.35;
      if (f.y > canvas.height) { f.y = -4; f.x = Math.random() * canvas.width; }
    }
    ctx.fill();
    requestAnimationFrame(tickSnow);
  }
  tickSnow();

  renderRails();
});