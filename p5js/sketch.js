// camera connection to cpx to server to p5.js on website
// p5.js feed screen save to computer. 

let video;


async function setup() {
  createCanvas(windowWidth, windowHeight);
  // Help blind or low-vision users understand your sketch
  describe("A 400 by 400 pixel gray canvas.");

  video = await createDiv('<iframe src="https://www.youtube.com/embed/aKtkvrf9wk4?si=Q16sPTr6eHKlJOJn&amp;controls=0" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>');

    video.position(0,0);
}

function draw() {
  background(0,0,0,0);

  // feed from camera duh
  // image(video, 10,10);

  rectMode(CENTER);
  rect(windowWidth/2, 9*(windowHeight/10), (windowWidth/4),(windowHeight/13));

  
  textSize(windowWidth/30);
  textAlign(CENTER, CENTER);
  text('screenshot', windowWidth/2, 9*(windowHeight/10));
    
}

function mouseClicked(){

if ((mouseX>((windowWidth/2)-(windowWidth/8))) && (mouseX<((windowWidth/2)+(windowWidth/8))) && (mouseY>((9*(windowHeight/10))-(windowHeight/26))) &&(mouseY<(9*(windowHeight/10))+(windowHeight/26))){
    saveCanvas('confessionCapture', 'jpg');
}
  
}


function gotData(data){

  print(data);
  print('hello world');
}