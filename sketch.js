let bg =137;
let bg2 =170;
let bg3 = 190;
let colors = ['#9bcf86','#48e2f7','#8f2207','#ed9316','#fce871'];
let bodyColour = 1;
let hacce = ['💿','☠','🌱']
let agosto= 1;
let jazz;


function setup(){
  createCanvas(1000, 1000)
   let button= createButton('change background')
   button.position(0, 100)
   button.mousePressed(repaint )
   let button2 =createButton('change body colour')
   button2.position(150, 100)
   button2.mousePressed(paintover)
   let button3 =createButton('change hair accsesories')
   button3.position(300, 100)
   button3.mousePressed(CHANGEHACC)
   let button4 = createButton('add body colour')
   button4.position(480,100)
   button4.mousePressed(addColour)

   //the div that holds the HACC emoji
 // jazz = createDiv(hacce[2])
  //jazz.position(300,300);
  //jazz.draggable()

}
function draw(){
  background(bg,bg2,bg3)
  body()
  arms()
  face()
  hacc()
  text()
}

function body(){
 noStroke()
 fill ( colors[bodyColour])
  //body
  ellipse(400,400,300,340)
}
function arms(){
   //rshoulder
  ellipse(550,400,110,80)
//handr
  ellipse(600,350,60,130)
 // lshoulder
  ellipse(250,460,110,80)
  //lhand
  ellipse(200,410,60,130)
}
function face(){
   //left eye
  fill('black')
  ellipse(350,360,28,37)
  //reye
  ellipse(450,360,28,37)
  //mouf
  stroke('red')
  noFill()
 arc(400, 400, 40, 40, 0, PI );
//lchekk
noStroke()
fill('#FFD4CA')
ellipse(320,405,50,30)
ellipse(490,405,50,30) 
}
function hacc(){

 textSize(248)
// text(hacce[agosto],300,300)
//jazz.html(hacce[agosto], 300, 300);

}
function repaint (){
 bg = random(255);
 bg2 = random(255);
 bg3 = random(255);
  }
function paintover(){
  if(bodyColour > 3 ){
    bodyColour = 0 ;
  } else {bodyColour++}
}
function CHANGEHACC(){
 if(agosto > 3 ){
   agosto= 0 ;
  } else {agosto++}
}

function addColour(){
  prompt('What colour would you like to add')
}