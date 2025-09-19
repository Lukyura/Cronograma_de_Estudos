const LEVEL_TITLES = [
  "Aventureiro Iniciante",
  "Explorador Novato",
  "Caçador de Tesouros",
  "Mestre das Armas",
  "Herói do Reino",
  "Guardião das Terras",
  "Lendário Guerreiro",
  "Conquistador Supremo",
  "Senhor das Sombras",
  "Imperador Celestial"
];

const XP_PER_PAGE = 1;
const XP_PER_MODULE = 10;
const MAX_XP = 156 * XP_PER_PAGE + 9 * XP_PER_MODULE + 164 * 1;

function calculateLevel(xp) {
  const level = Math.floor(xp / 50);
  return level < LEVEL_TITLES.length ? level : LEVEL_TITLES.length - 1;
}

function updateXP() {
  let pages = parseInt(document.getElementById('pages-read').innerText);
  let mods = parseInt(document.getElementById('modules-completed').innerText);
  let mainMissionProgress = parseInt(document.getElementById('main-progress').innerText);
  

  let xp = pages * XP_PER_PAGE + mods * XP_PER_MODULE + mainMissionProgress * 1;

  
  document.getElementById('xp-progress').max = MAX_XP;
  document.getElementById('xp-progress').value = xp;
  document.getElementById('xp-count').innerText = xp;

  let levelIndex = calculateLevel(xp);
  document.getElementById('level-count').innerText = LEVEL_TITLES[levelIndex];
  document.getElementById('nomeNivel').innerText = LEVEL_TITLES[levelIndex];


  const avatarContainer = document.querySelector('.avatar');
  const avatarImg = document.getElementById('avatarImagem');

  avatarContainer.classList.add('fade-out');

  setTimeout(() => {
    avatarImg.src = `assets/nivel${levelIndex + 1}.png`;
    avatarContainer.classList.remove('fade-out');
    avatarContainer.classList.add('fade-in');

    setTimeout(() => {
      avatarContainer.classList.remove('fade-in');
    }, 500);
  }, 300);
}

function updateMainProgress(increment) {
  let progressElement = document.getElementById('main-progress');
  let current = parseInt(progressElement.innerText);
  let updated = Math.min(current + increment, 164);
  progressElement.innerText = updated;
  updateXP();
  saveProgress();
}


function updateProgress(id, increment) {
  let elt = document.getElementById(id);
  let current = parseInt(elt.innerText);
  let max = (id === 'pages-read' ? 156 : 9);
  elt.innerText = Math.min(current + increment, max);
  updateXP();
  saveProgress();
}


function saveProgress() {
  localStorage.setItem('pagesRead', document.getElementById('pages-read').innerText);
  localStorage.setItem('modulesCompleted', document.getElementById('modules-completed').innerText);
  localStorage.setItem('mainProgress', document.getElementById('main-progress').innerText);
}


function loadProgress() {
  if (localStorage.pagesRead) {
    document.getElementById('pages-read').innerText = localStorage.pagesRead;
  }
  if (localStorage.modulesCompleted) {
    document.getElementById('modules-completed').innerText = localStorage.modulesCompleted;
  }
  if (localStorage.mainProgress) {
    document.getElementById('main-progress').innerText = localStorage.mainProgress;
  }
  updateXP();
}

function resetProgress() {
  localStorage.clear();
  document.getElementById('pages-read').innerText = '0';
  document.getElementById('modules-completed').innerText = '0';
  document.getElementById('main-progress').innerText = '0';
  updateXP();
}


window.onload = function () {
  loadProgress();
  initializeMainMission();
};


const mainMissionConfig = {
  title: "Missão Atual",
  description: "Curso OrigamID – Aulas Concluídas",
  id: "main-progress",
  total: 164,
  xpPerUnit: 1,
};


function initializeMainMission() {
  document.getElementById("main-mission-title").innerText = mainMissionConfig.title;
  document.getElementById("main-mission-description").innerHTML = 
    `${mainMissionConfig.description}: <span id="${mainMissionConfig.id}">0</span> / ${mainMissionConfig.total}`;
}

function getMainMissionXP() {
  const value = parseInt(document.getElementById(mainMissionConfig.id).innerText);
  return value * mainMissionConfig.xpPerUnit;
}
