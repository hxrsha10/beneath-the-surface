const playerImg = new Image();
playerImg.src = "assets/player.png";

const monsterImg = new Image();
monsterImg.src = "assets/monster.png";

const bgNormal = new Image();
bgNormal.src = "assets/bg_normal.png";

const bgDark = new Image();
bgDark.src = "assets/bg_dark.png";

const obstacleImg = new Image();
obstacleImg.src = "assets/obstacle.png";

const flipSound = new Audio("assets/sound/flip.wav");
const hitSound = new Audio("assets/sound/hit.wav");
const bgm = new Audio("assets/sound/bgm.mp3");
bgm.loop = true;
bgm.volume = 0.3;
bgm.play();