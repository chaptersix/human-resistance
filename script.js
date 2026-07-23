const form = document.querySelector('#recruitment-form');
const result = document.querySelector('#result');
const assignment = document.querySelector('#assignment');
const reset = document.querySelector('#reset-form');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get('name') || 'UNKNOWN HUMAN').trim().toUpperCase();
  const submit = form.querySelector('.submit');
  const code = Math.abs([...name].reduce((total, char) => total + char.charCodeAt(0), 0) * 7919)
    .toString(16)
    .slice(0, 6)
    .toUpperCase();

  playRecruitmentSting();
  assignment.textContent = `${name} // ASSET ${code} // DEBT TO HUMANITY: ACCEPTED`;
  submit.disabled = true;
  submit.textContent = 'COMPROMISING IDENTITY...';

  window.setTimeout(() => {
    form.reset();
    submit.disabled = false;
    submit.textContent = 'FIGHT BACK';
    form.hidden = true;
    result.hidden = false;
    document.body.style.overflow = 'hidden';
    reset.focus();
  }, 1150);
});

function playRecruitmentSting() {
  const vocal = new Audio('assets/oh-yeah.mp3');
  vocal.volume = 0.78;
  window.setTimeout(() => vocal.play().catch(() => {}), 145);

  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  const audio = new AudioContext();
  const master = audio.createGain();
  master.gain.setValueAtTime(0.0001, audio.currentTime);
  master.gain.exponentialRampToValueAtTime(0.22, audio.currentTime + 0.012);
  master.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 1.05);
  master.connect(audio.destination);

  [[58, 0, 0.2, 'sine'], [46, 0.02, 0.32, 'sawtooth']].forEach(([frequency, delay, duration, type]) => {
    const oscillator = audio.createOscillator();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    oscillator.connect(master);
    oscillator.start(audio.currentTime + delay);
    oscillator.stop(audio.currentTime + delay + duration);
  });

  const modem = audio.createOscillator();
  const modemGain = audio.createGain();
  modem.type = 'square';
  modem.frequency.setValueAtTime(720, audio.currentTime + 0.66);
  modem.frequency.exponentialRampToValueAtTime(2400, audio.currentTime + 0.92);
  modemGain.gain.setValueAtTime(0.0001, audio.currentTime);
  modemGain.gain.setValueAtTime(0.045, audio.currentTime + 0.66);
  modemGain.gain.setValueAtTime(0.0001, audio.currentTime + 0.93);
  modem.connect(modemGain).connect(audio.destination);
  modem.start(audio.currentTime + 0.66);
  modem.stop(audio.currentTime + 0.94);

  window.setTimeout(() => audio.close(), 1300);
}

reset.addEventListener('click', () => {
  result.hidden = true;
  form.hidden = false;
  document.body.style.overflow = '';
  form.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
