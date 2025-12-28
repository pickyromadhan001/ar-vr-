let cam;
let modelA, modelB;
let texA, texB;

// AUDIO
let tapSound, bgm;

let selectedModel = null;
let placedObjects = [];
let bgmStarted = false; // untuk autoplay setelah user interaksi

function preload() {
  // === MODEL & TEXTURE ===
  modelA = loadModel("character-a.obj", true); // path sesuai lokasi file Anda
  modelB = loadModel("character-b.obj", true);

  texA = loadImage("texture-a.png");
  texB = loadImage("texture-b.png");

  // === AUDIO ===
  soundFormats("mp3", "wav");

  tapSound = loadSound("tap.mp3",
    () => console.log("SFX Tap loaded"),
    () => console.error("Gagal load tap.mp3")
  );

  bgm = loadSound("bgm.mp3",
    () => console.log("BGM loaded"),
    () => console.error("Gagal load bgm.mp3")
  );
}

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);

  // Kamera belakang
  cam = createCapture({
    video: { facingMode: "environment" },
    audio: false
  });
  cam.size(windowWidth, windowHeight);
  cam.hide();

  // UI tombol
  document.getElementById("btnA").onclick = () => selectedModel = "A";
  document.getElementById("btnB").onclick = () => selectedModel = "B";
}

function draw() {
  background(0);

  // === KAMERA BACKGROUND ===
  push();
  translate(-width / 2, -height / 2);
  image(cam, 0, 0, width, height);
  pop();

  // === LIGHTING VISUAL POLISH ===
  ambientLight(120);
  directionalLight(255, 255, 255, 0.5, -1, -0.5);
  pointLight(255, 255, 255, mouseX - width / 2, mouseY - height / 2, 300);

  // === RENDER OBJEK ===
  for (let obj of placedObjects) {
    push();

    let floatY = sin(frameCount * 0.05 + obj.phase) * 12;
    translate(obj.x, obj.y + floatY, 0);
    rotateY(frameCount * 0.01);
    scale(0.4);

    specularMaterial(255);
    shininess(80);
    texture(obj.texture);
    model(obj.model);

    pop();
  }
}

// === TAP TO PLACE + SFX + START BGM ===
function mousePressed() {
  // Start BGM hanya sekali setelah user klik
  if (!bgmStarted && bgm && bgm.isLoaded()) {
    bgm.setVolume(0.4);
    bgm.loop();
    bgmStarted = true;
  }

  if (mouseY > height - 120) return; // jangan tap UI bawah
  if (!selectedModel) return;

  // Mainkan SFX tap
  if (tapSound && tapSound.isLoaded()) tapSound.play();

  if (selectedModel === "A") {
    placedObjects.push({
      model: modelA,
      texture: texA,
      x: mouseX - width / 2,
      y: mouseY - height / 2,
      phase: random(TWO_PI)
    });
  }

  if (selectedModel === "B") {
    placedObjects.push({
      model: modelB,
      texture: texB,
      x: mouseX - width / 2,
      y: mouseY - height / 2,
      phase: random(TWO_PI)
    });
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
