let sPoints, sRadius, sZoom;

function setup() {
  createCanvas(windowWidth, windowHeight);
  
  // Penempatan Slider di kiri agar tidak menabrak teks
  let xPos = 20;
  createP('1. Jumlah Titik').position(xPos, 10).style('font-weight', 'bold');
  sPoints = createSlider(3, 500, 3);
  sPoints.position(xPos, 45);
  sPoints.style('width', '150px');

  createP('2. Jari-jari (Radius)').position(xPos, 75).style('font-weight', 'bold');
  sRadius = createSlider(50, 300, 150);
  sRadius.position(xPos, 110);
  sRadius.style('width', '150px');

  createP('3. ZOOM (Lihat Garis Lurus)').position(xPos, 140).style('font-weight', 'bold').style('color', 'red');
  sZoom = createSlider(1, 40, 1, 0.1); // Zoom sampai 40x
  sZoom.position(xPos, 175);
  sZoom.style('width', '150px');
}

function draw() {
  background(250);

  let numPoints = sPoints.value();
  let radius = sRadius.value();
  let zoom = sZoom.value();

  // Panel Informasi
  fill(0);
  noStroke();
  textSize(14);
  textAlign(LEFT);
  text("Titik: " + numPoints, 180, 60);
  text("Radius: " + radius + "px", 180, 125);
  text("Zoom: " + zoom.toFixed(1) + "x", 180, 190);

  push(); 
  // --- LOGIKA KAMERA ---
  // Kita pindahkan layar ke tengah
  translate(width / 2, height / 2); 
  
  // Agar zoom mengarah ke tepi kanan lingkaran, 
  // kita geser "kamera" secara proporsional dengan nilai zoom
  let focusShift = radius * (1 - 1/zoom);
  translate(-focusShift * zoom, 0); 
  
  scale(zoom); 

  // 1. Gambar Lingkaran Referensi (Sempurna)
  noFill();
  stroke(220); 
  strokeWeight(1 / zoom); 
  ellipse(0, 0, radius * 2);

  // 2. Gambar Garis Jari-jari
  stroke(100, 150, 255, 30);
  for (let i = 0; i < numPoints; i++) {
    let angle = map(i, 0, numPoints, 0, TWO_PI);
    line(0, 0, cos(angle) * radius, sin(angle) * radius);
  }

  // 3. Gambar Poligon (Garis antar titik)
  stroke(0);
  strokeWeight(2 / zoom);
  noFill();
  beginShape();
  for (let i = 0; i < numPoints; i++) {
    let angle = map(i, 0, numPoints, 0, TWO_PI);
    let x = cos(angle) * radius;
    let y = sin(angle) * radius;
    vertex(x, y);
    
    // Gambar titik sudut
    push();
    fill(255, 0, 0);
    noStroke();
    ellipse(x, y, 4/zoom, 4/zoom);
    pop();
  }
  endShape(CLOSE);

  // 4. Titik Pusat
  fill(0);
  ellipse(0, 0, 6/zoom, 6/zoom);
  pop(); 

  // Instruksi di bawah
  textAlign(CENTER);
  textSize(16);
  fill(80);
  if (zoom > 10) {
    text("BUKTI: Pada zoom " + zoom.toFixed(0) + "x, terlihat garis hitam adalah garis LURUS yang menghubungkan titik merah.", width/2, height - 30);
  } else {
    text("Geser Slider ZOOM ke kanan untuk melihat tepi lingkaran lebih dekat.", width/2, height - 30);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
