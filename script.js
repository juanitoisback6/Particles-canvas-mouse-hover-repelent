let canva = document.getElementById("canva");
let c = canva.getContext('2d');

canva.width = window.innerWidth;
canva.height = window.innerHeight;



// Objeto global para guardar la posición del mouse
let mouse = {
    x: undefined,
    y: undefined
}

// Evento que actualiza las coordenadas cada vez que mueves el mouse
window.addEventListener('mousemove', (event) => {

 

    mouse.x = event.x;
    mouse.y = event.y;

 
    
    console.log(mouse); // (Opcional) Para que veas que funciona
});


//This listener helps to know when the mouse is out, when it is out, the values of X and Y are undefined, this helps to remove the hover. It changes the object mouse 
window.addEventListener("mouseout", ()=> {
     mouse.x = undefined;
    mouse.y = undefined;
})

//OOP
 //Here there is a constructor where there is the propeties or constructor and the functions known as methods
class Cuadrado {
    constructor(x, y, dx, dy, color) {
        this.x = x;
        this.y = y;
        this.dx = dx;
        this.dy = dy;
        this.color = color;
        this.size = 7.5;
        this.minSize = 1.2; 
    }
 

    // Method to create the square
    draw() {
        c.fillStyle = this.color;
        c.fillRect(this.x, this.y, this.size, this.size);
    }

     // method to explain if the square touches the end of the window it has to get back or bounce
    update() {
         
        if (this.x + this.size > window.innerWidth || this.x < 0) {
            this.dx = -this.dx;
        }
        if (this.y + this.size > window.innerHeight || this.y < 0) {
            this.dy = -this.dy;
        }
 
        this.x += this.dx;
        this.y += this.dy;

//This helps to know where is the mouse, once it knows where is it, it increases the size of the near squares
if (mouse.x - this.x < 50 && mouse.x - this.x > - 50 && mouse.y - this.y < 50 && mouse.y - this.y > - 50){

    if (this.size < 5){
        this.size += 0.2;
    }
    if (mouse.x < this.x){
        this.x -=3;
    }else{
        this.x +=3;
    }

    if (mouse.y < this.y) {
            this.y += 3; 
        } else {
            this.y -= 3;
        }

} else if (this.size > this.minSize){
this.size -= 0.1;

}
         
        this.draw();
    }
}

 
// Array to add the new squares
let arrayCuadrados = [];

function init() {
    arrayCuadrados=[];
    for(let i = 0; i < 5000; i++) {
          let size = 1; 
  let x = Math.random()* (innerWidth - size * 2) + size;
  let y = Math.random()* (innerHeight - size * 2) + size;
   let dx = Math.random()*10
  let dy = Math.random()*1
  let color = `white`;
  arrayCuadrados.push (new Cuadrado (x,y,dx,dy,color))
    }
}

// for (i=0; i < 2000; i++){
//    let size = 1; 
//   let x = Math.random()* (innerWidth - size * 2) + size;
//   let y = Math.random()* (innerHeight - size * 2) + size;
//    let dx = Math.random()*10
//   let dy = Math.random()*1
//   let color = `white`
 
//   arrayCuadrados.push (new Cuadrado (x,y,dx,dy,color))

// }
 

function animate() {
    requestAnimationFrame(animate);

    // si se deja y en 100 puede funcionar como una navbar que se dibuja
    c.clearRect(0, 0, innerWidth, innerHeight);

 arrayCuadrados.forEach((innerSquares)=>{

  //Here its used update() because it refreshes and also give the move of the squares
  innerSquares.update();
 })
     
}

window.addEventListener("resize", ()=>{
     canva.width = window.innerWidth;
     canva.height = window.innerHeight;

     init();

     
})

init();
animate();