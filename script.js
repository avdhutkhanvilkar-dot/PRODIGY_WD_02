

const display = document.getElementById('display');
const startPauseBtn = document.getElementById('startPauseBtn');
const lapBtn = document.getElementById('lapBtn');
const resetBtn = document.getElementById('resetBtn');
const lapsList = document.getElementById('lapsList');

let startTime = 0;          
let elapsed = 0;            
let rafId = null;         
let running = false;
let lapCount = 0;


function formatTime(ms){
  const totalCentis = Math.floor(ms / 10);
  const centis = totalCentis % 100;
  const totalSeconds = Math.floor(totalCentis / 100);
  const secs = totalSeconds % 60;
  const mins = Math.floor(totalSeconds / 60);

  const mm = String(mins).padStart(2, '0');
  const ss = String(secs).padStart(2, '0');
  const cs = String(centis).padStart(2, '0');

  return `${mm}:${ss}.${cs}`;
}

function updateDisplay(ms){
  display.textContent = formatTime(ms);
}


function tick(){
  const now = performance.now();
  elapsed = now - startTime;
  updateDisplay(elapsed);
  rafId = requestAnimationFrame(tick);
}

function startTimer(){
  if (running) return;
  running = true;
  startPauseBtn.textContent = 'Pause';
  startPauseBtn.setAttribute('aria-pressed', 'true');
  lapBtn.disabled = false;
  resetBtn.disabled = false;

  
  startTime = performance.now() - elapsed;
  rafId = requestAnimationFrame(tick);
}

function pauseTimer(){
  if (!running) return;
  running = false;
  startPauseBtn.textContent = 'Start';
  startPauseBtn.setAttribute('aria-pressed', 'false');
  if (rafId) cancelAnimationFrame(rafId);
  rafId = null;
  
}

function resetTimer(){
  if (rafId) cancelAnimationFrame(rafId);
  rafId = null;
  running = false;
  elapsed = 0;
  updateDisplay(0);
  startPauseBtn.textContent = 'Start';
  startPauseBtn.setAttribute('aria-pressed', 'false');
  lapBtn.disabled = true;
  resetBtn.disabled = true;
  clearLaps();
  lapCount = 0;
}

function recordLap(){
  lapCount += 1;
  const li = document.createElement('li');
  li.innerHTML = `<span>Lap ${lapCount}</span><strong>${formatTime(elapsed)}</strong>`;
 
  lapsList.insertBefore(li, lapsList.firstChild);
  
  lapsList.scrollTop = 0;
}


function clearLaps(){
  lapsList.innerHTML = '';
}


startPauseBtn.addEventListener('click', () => {
  if (!running) startTimer();
  else pauseTimer();
});

lapBtn.addEventListener('click', () => {
  if (running) recordLap();
});

resetBtn.addEventListener('click', () => {
  resetTimer();
});


document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (e.code === 'Space') {
    e.preventDefault();
    startPauseBtn.click();
  } else if (e.key.toLowerCase() === 'l') {
    if (!lapBtn.disabled) lapBtn.click();
  } else if (e.key.toLowerCase() === 'r') {
    if (!resetBtn.disabled) resetBtn.click();
  }
});


updateDisplay(0);
