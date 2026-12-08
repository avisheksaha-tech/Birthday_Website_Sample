/* ================= 1. CUSTOM CURSOR ================= */
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');
document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  follower.style.left = e.clientX + 'px';
  follower.style.top = e.clientY + 'px';
});
document.addEventListener('click', (e) => {
  const heart = document.createElement('div');
  heart.classList.add('click-heart');
  heart.innerHTML = '💖';
  heart.style.left = e.clientX + 'px';
  heart.style.top = e.clientY + 'px';
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 1000);
});

/* ================= 2. BACKGROUND STARS ================= */
const bgParticles = document.getElementById('bg-particles');
for (let i = 0; i < 50; i++) {
  const star = document.createElement('div');
  star.classList.add('star');
  const size = Math.random() * 4 + 2;
  star.style.width = size + 'px';
  star.style.height = size + 'px';
  star.style.left = Math.random() * 100 + 'vw';
  star.style.top = Math.random() * 100 + 'vh';
  star.style.animationDuration = Math.random() * 3 + 1 + 's';
  star.style.animationDelay = Math.random() * 3 + 's';
  bgParticles.appendChild(star);
}

/* ================= 3. GIFT & CAKE & LANTERN ================= */
function openGift() { document.getElementById('giftPopup').style.display = 'flex'; fireConfetti(); }
function closeGift() { document.getElementById('giftPopup').style.display = 'none'; }
function openLantern() { document.getElementById('lanternPopup').style.display = 'flex'; }
function closeLantern() { document.getElementById('lanternPopup').style.display = 'none'; }



function blowCandles() {
  const blowText = document.getElementById('blowText');
  blowText.innerHTML = "Wish Granted! ✨<br>Happy Birthday!";
  blowText.style.color = '#fff';
  blowText.style.background = 'rgba(255, 153, 204, 0.4)';
  fireConfetti();
}

/* ================= 4. COUNTDOWN ================= */
const countDownDate = new Date("Dec 3, 2027 00:00:00").getTime();
setInterval(function() {
  const now = new Date().getTime();
  const distance = countDownDate - now;
  if(distance < 0) return;
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);
  document.getElementById("days").innerText = days < 10 ? "0" + days : days;
  document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
  document.getElementById("mins").innerText = minutes < 10 ? "0" + minutes : minutes;
  document.getElementById("secs").innerText = seconds < 10 ? "0" + seconds : seconds;
}, 1000);

/* ================= 5. CONFETTI & BALLOONS ================= */
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
const colors = ['#ff99cc', '#b57edc', '#ffffff', '#ffb3d9', '#ffd700'];

function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function fireConfetti() {
  for (let i = 0; i < 150; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: canvas.height - 20,
      vx: (Math.random() - 0.5) * 10,
      vy: (Math.random() - 0.8) * 15,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.2,
    });
  }
  if (!animating) animateConfetti();
}

let animating = false;
function animateConfetti() {
  animating = true;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, index) => {
    p.x += p.vx; p.y += p.vy; p.vy += 0.2; p.vx *= 0.98; p.rot += p.rotSpeed;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size / 2);
    ctx.restore();
    if (p.y > canvas.height || p.x < 0 || p.x > canvas.width) particles.splice(index, 1);
  });
  if (particles.length > 0) requestAnimationFrame(animateConfetti);
  else { animating = false; ctx.clearRect(0, 0, canvas.width, canvas.height); }
}

function spawnBalloon() {
  const container = document.getElementById('balloon-container');
  const balloon = document.createElement('div');
  balloon.classList.add('balloon');
  balloon.style.left = Math.random() * 90 + 'vw';
  balloon.style.animationDuration = (Math.random() * 3 + 4) + 's'; 
  container.appendChild(balloon);
  balloon.addEventListener('click', () => {
    balloon.classList.add('pop');
    setTimeout(() => balloon.remove(), 300);
  });
  setTimeout(() => balloon.remove(), 7000);
}

setInterval(() => {
  if(Math.random() > 0.5) spawnBalloon();
}, 3000);

/* ================= 6. 3D TILT EFFECT ================= */
const tiltCards = document.querySelectorAll('.tilt-card');
tiltCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale(1)`;
  });
});

/* ================= 7. SCRATCH CARDS ================= */
const scratchCanvases = document.querySelectorAll('.scratch-canvas');
scratchCanvases.forEach(canvas => {
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
  ctx.fillStyle = '#ff99cc';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.font = 'bold 18px Poppins, sans-serif';
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Scratch Me! 💖', canvas.width / 2, canvas.height / 2);
  
  let isDrawing = false;
  ctx.globalCompositeOperation = 'destination-out';

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  };
  const scratch = (e) => {
    if (!isDrawing) return;
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.fill();
  };
  canvas.addEventListener('mousedown', () => isDrawing = true);
  canvas.addEventListener('mouseup', () => isDrawing = false);
  canvas.addEventListener('mouseleave', () => isDrawing = false);
  canvas.addEventListener('mousemove', scratch);
  canvas.addEventListener('touchstart', (e) => { isDrawing = true; scratch(e); e.preventDefault(); }, { passive: false });
  canvas.addEventListener('touchend', () => isDrawing = false);
  canvas.addEventListener('touchmove', (e) => { scratch(e); e.preventDefault(); }, { passive: false });
});

/* ================= 8. PREMIUM VOICE PLAYER 1 ================= */
const waveContainer = document.getElementById('waveformPremium');
const progressBar = document.getElementById('progressBar');
const audioEl = document.getElementById('myVoiceAudio');
const playBtn = document.getElementById('voiceBtnPremium');
const bgMusic = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
let isPlayingSynth = false;
let synthTimeout;

for (let i = 0; i < 35; i++) {
  const bar = document.createElement('div');
  bar.classList.add('bar');
  bar.style.height = Math.random() * 25 + 5 + 'px';
  waveContainer.appendChild(bar);
}

function playMyVoice() {
  const wave = document.getElementById('waveformPremium');
  const audioSrc = audioEl.querySelector('source') ? audioEl.querySelector('source').getAttribute('src') : "";

  if (audioSrc && audioSrc !== "" && !audioSrc.includes("my_voice.mp3")) {
    if (!bgMusic.paused) bgMusic.pause();
    if (isPlayingSynth) {
      isPlayingSynth = false;
      clearTimeout(synthTimeout);
      wave.classList.remove('playing');
      progressBar.style.width = '0%';
    }
    if (audioEl.paused) {
      audioEl.play().catch(e => console.log("Audio play failed"));
      playBtn.innerHTML = '⏸';
      wave.classList.add('playing');
    } else {
      audioEl.pause();
      playBtn.innerHTML = '▶';
      wave.classList.remove('playing');
      bgMusic.play(); 
    }
    audioEl.onended = () => {
      playBtn.innerHTML = '▶';
      wave.classList.remove('playing');
      progressBar.style.width = '0%';
      bgMusic.play(); 
    };
    audioEl.ontimeupdate = () => {
      const percent = (audioEl.currentTime / audioEl.duration) * 100;
      progressBar.style.width = percent + '%';
    };
    return;
  }

  if (isPlayingSynth) {
    isPlayingSynth = false;
    clearTimeout(synthTimeout);
    playBtn.innerHTML = '▶';
    wave.classList.remove('playing');
    progressBar.style.width = '0%';
    bgMusic.play();
    return;
  }

  if (!bgMusic.paused) bgMusic.pause();
  isPlayingSynth = true;
  playBtn.innerHTML = '⏸';
  wave.classList.add('playing');
  
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  const actx = new AudioContext();
  
  const melody = [
    { note: 261.63, dur: 0.3 }, { note: 261.63, dur: 0.3 }, { note: 293.66, dur: 0.6 }, 
    { note: 261.63, dur: 0.6 }, { note: 349.23, dur: 0.6 }, { note: 329.63, dur: 1.0 }, 
    { note: 261.63, dur: 0.3 }, { note: 261.63, dur: 0.3 }, { note: 293.66, dur: 0.6 }, 
    { note: 261.63, dur: 0.6 }, { note: 392.00, dur: 0.6 }, { note: 349.23, dur: 1.0 }, 
    { note: 261.63, dur: 0.3 }, { note: 261.63, dur: 0.3 }, { note: 523.25, dur: 0.6 }, 
    { note: 440.00, dur: 0.6 }, { note: 349.23, dur: 0.6 }, { note: 329.63, dur: 0.6 }, { note: 293.66, dur: 1.0 }, 
    { note: 466.16, dur: 0.3 }, { note: 466.16, dur: 0.3 }, { note: 440.00, dur: 0.6 }, 
    { note: 349.23, dur: 0.6 }, { note: 392.00, dur: 0.6 }, { note: 349.23, dur: 1.0 }
  ];

  let t = actx.currentTime;
  let totalDuration = 0;
  melody.forEach((item) => { totalDuration += item.dur; });

  melody.forEach((item) => {
    const osc = actx.createOscillator();
    const gain = actx.createGain();
    osc.type = 'triangle'; 
    osc.frequency.value = item.note;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.2, t + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, t + item.dur);
    osc.connect(gain).connect(actx.destination);
    osc.start(t);
    osc.stop(t + item.dur);
    t += item.dur;
  });

  let elapsed = 0;
  const interval = setInterval(() => {
    if (!isPlayingSynth) { clearInterval(interval); return; }
    elapsed += 0.1;
    progressBar.style.width = (elapsed / totalDuration * 100) + '%';
  }, 100);

  synthTimeout = setTimeout(() => {
    isPlayingSynth = false;
    clearInterval(interval);
    playBtn.innerHTML = '▶';
    wave.classList.remove('playing');
    progressBar.style.width = '0%';
    bgMusic.play();
  }, totalDuration * 1000);
}

/* ================= 9. PREMIUM VOICE PLAYER 2 (GOOGLE DRIVE FIX) ================= */
const waveContainer2 = document.getElementById('waveformPremium2');
const progressBar2 = document.getElementById('progressBar2');
const audioEl2 = document.getElementById('myVoiceAudio2');
const playBtn2 = document.getElementById('voiceBtnPremium2');
let isPlayingSynth2 = false;
let synthTimeout2;

for (let i = 0; i < 35; i++) {
  const bar = document.createElement('div');
  bar.classList.add('bar');
  bar.style.height = Math.random() * 25 + 5 + 'px';
  waveContainer2.appendChild(bar);
}

function playMyVoice2() {
  const wave2 = document.getElementById('waveformPremium2');
  const audioSrc2 = audioEl2.querySelector('source') ? audioEl2.querySelector('source').getAttribute('src') : "";

  if (audioSrc2 && audioSrc2 !== "" && !audioSrc2.includes("my_voice.mp3")) {
    if (!bgMusic.paused) bgMusic.pause();

    if (isPlayingSynth2) {
      isPlayingSynth2 = false;
      clearTimeout(synthTimeout2);
      wave2.classList.remove('playing');
      progressBar2.style.width = '0%';
    }

    if (audioEl2.paused) {
      // Try to play the Google Drive audio
      let playPromise = audioEl2.play();
      if (playPromise !== undefined) {
        playPromise.then(_ => {
          // Play successful
          playBtn2.innerHTML = '⏸';
          wave2.classList.add('playing');
        })
        .catch(error => {
          // Browser blocked Google Drive (Error dhorlo!)
          console.log("Google Drive CORS issue. Opening new tab...");
          alert("Please click OK to open the audio in a new tab due to browser restrictions then download it to play locally.");
          window.open("https://drive.google.com/file/d/1C3LBCa8PgkYOd1o0fgTEcZ3oneY2DJBN/view", "_blank");
        });
      }
    } else {
      audioEl2.pause();
      playBtn2.innerHTML = '▶';
      wave2.classList.remove('playing');
      bgMusic.play();
    }
    
    audioEl2.onended = () => {
      playBtn2.innerHTML = '▶';
      wave2.classList.remove('playing');
      progressBar2.style.width = '0%';
      bgMusic.play();
    };

    audioEl2.ontimeupdate = () => {
      const percent = (audioEl2.currentTime / audioEl2.duration) * 100;
      progressBar2.style.width = percent + '%';
    };
    return;
  }

  if (isPlayingSynth2) {
    isPlayingSynth2 = false;
    clearTimeout(synthTimeout2);
    playBtn2.innerHTML = '▶';
    wave2.classList.remove('playing');
    progressBar2.style.width = '0%';
    bgMusic.play();
    return;
  }

  if (!bgMusic.paused) bgMusic.pause();
  isPlayingSynth2 = true;
  playBtn2.innerHTML = '⏸';
  wave2.classList.add('playing');
  
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  const actx = new AudioContext();
  
  const melody2 = [
    { note: 261.63, dur: 0.3 }, { note: 261.63, dur: 0.3 }, { note: 293.66, dur: 0.6 }, 
    { note: 261.63, dur: 0.6 }, { note: 349.23, dur: 0.6 }, { note: 329.63, dur: 1.0 }, 
    { note: 261.63, dur: 0.3 }, { note: 261.63, dur: 0.3 }, { note: 293.66, dur: 0.6 }, 
    { note: 261.63, dur: 0.6 }, { note: 392.00, dur: 0.6 }, { note: 349.23, dur: 1.0 }, 
    { note: 261.63, dur: 0.3 }, { note: 261.63, dur: 0.3 }, { note: 523.25, dur: 0.6 }, 
    { note: 440.00, dur: 0.6 }, { note: 349.23, dur: 0.6 }, { note: 329.63, dur: 0.6 }, { note: 293.66, dur: 1.0 }, 
    { note: 466.16, dur: 0.3 }, { note: 466.16, dur: 0.3 }, { note: 440.00, dur: 0.6 }, 
    { note: 349.23, dur: 0.6 }, { note: 392.00, dur: 0.6 }, { note: 349.23, dur: 1.0 }
  ];

  let t = actx.currentTime;
  let totalDuration = 0;
  melody2.forEach((item) => { totalDuration += item.dur; });

  melody2.forEach((item) => {
    const osc = actx.createOscillator();
    const gain = actx.createGain();
    osc.type = 'triangle'; 
    osc.frequency.value = item.note;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.2, t + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, t + item.dur);
    osc.connect(gain).connect(actx.destination);
    osc.start(t);
    osc.stop(t + item.dur);
    t += item.dur;
  });

  let elapsed = 0;
  const interval = setInterval(() => {
    if (!isPlayingSynth2) { clearInterval(interval); return; }
    elapsed += 0.1;
    progressBar2.style.width = (elapsed / totalDuration * 100) + '%';
  }, 100);

  synthTimeout2 = setTimeout(() => {
    isPlayingSynth2 = false;
    clearInterval(interval);
    playBtn2.innerHTML = '▶';
    wave2.classList.remove('playing');
    progressBar2.style.width = '0%';
    bgMusic.play();
  }, totalDuration * 1000);
}

/* Background Music Toggle */
let isMusicPlaying = true;
function toggleMusic() {
  if (!isMusicPlaying) { bgMusic.play(); musicBtn.innerHTML = '🎵'; isMusicPlaying = true; }
  else { bgMusic.pause(); musicBtn.innerHTML = '🔇'; isMusicPlaying = false; }
}

/* ================= 10. FINALE: HAPPY CHECK & PROPOSAL ================= */
const noBtn = document.getElementById('noBtn');
const proposalBox = document.getElementById('proposalBox');

noBtn.addEventListener('mouseover', () => {
  const parentRect = noBtn.parentElement.getBoundingClientRect();
  const x = Math.random() * (parentRect.width - noBtn.offsetWidth);
  const y = Math.random() * (parentRect.height - noBtn.offsetHeight);
  noBtn.style.position = 'absolute'; 
  noBtn.style.left = x + 'px';
  noBtn.style.top = y + 'px';
});

noBtn.addEventListener('touchstart', (e) => {
  e.preventDefault();
  const parentRect = noBtn.parentElement.getBoundingClientRect();
  const x = Math.random() * (parentRect.width - noBtn.offsetWidth);
  const y = Math.random() * (parentRect.height - noBtn.offsetHeight);
  noBtn.style.position = 'absolute';
  noBtn.style.left = x + 'px';
  noBtn.style.top = y + 'px';
});

function showProposal() {
  proposalBox.style.display = 'block';
  fireConfetti();
  proposalBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/* ================= 11. CUSTOM POPUP LOGIC ================= */
function sendLove() {
  fireConfetti();
  document.getElementById('customPopup').classList.add('show');
}

function closeCustomPopup() {
  document.getElementById('customPopup').classList.remove('show');
}

/* ================= 12. SMOOTH SCROLL ================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});