const Color=["red","white","orange","blue","yellow"]

//Generar capa de espacio
const generateSpaceLayer = (size,selector,totalStar,duration ) => {
const color = Color[Math.floor(Math.random() * Color.length)]     
const layer =[]
for (let i = 0; i<totalStar; i++) {
    const x= Math.floor(Math.random() *100);
    const y= Math.floor(Math.random () *100);
    layer.push(`${x}vw ${y}vh 0  ${color}, ${x}vw ${y -100}vh 0 ${color} `)
    
};
//Aseder alos estylos 
  const container = document.querySelector(selector);
  container.style.setProperty("--space-layer",layer.join(","));
  container.style.setProperty("--size",size);
  container.style.setProperty("--duration" , duration);
}
// Generar tamaño numero de estrellas, tiempo en segundos 
generateSpaceLayer("4px", ".space-1", 100, "20s");
generateSpaceLayer("2px", ".space-2", 100, "40s");
generateSpaceLayer("3px", ".space-3", 200, "60s");


//mover nave de izquierda derecha

let nave = document.querySelector(".nave");
let container=document.querySelector(".container");
let laser = document.getElementById ("laser");
let explosionAudio = document.getElementById("explosion");
let live = document.querySelector("i");
let times = document.getElementById("times");
let lives =5;
let second= 60;
setInterval(() =>{
 second--;
 times.textContent=second;
 if (second===0){
  alert ('you win bravooo 🤩😎😍🥰❤️');
  location.reload();
 }
}, 2000)

document.addEventListener("mousemove",(e) =>{
  nave.style.left= (e.clientX -40)+'px'; //el -40 mitad de la nave

})
//generar bala o disparos 
document.addEventListener("click",()=>{
  let bala =document.createElement("div");
  bala.classList.add("bala");
  laser.play();

  // 1. Obtenemos la posición actual de la nave en la pantalla
    let rectNave = nave.getBoundingClientRect();

    // 2. Posicionamos la bala justo en el centro horizontal de la nave
    // La mitad de la nave (rectNave.left + rectNave.width / 2)
    // Menos la mitad de la bala (5px)
    let posicionX = rectNave.left + (rectNave.width / 2) -5;

    bala.style.left = posicionX + "px";
    bala.style.bottom = "130px"; // Ajusta esto para que salga de la punta (50px base + 80px altura nave)
    
    // Es mejor meter la bala dentro del container para que herede el contexto
    document.querySelector(".container").appendChild(bala);

    // 3. Eliminar la bala después de un tiempo para no llenar el DOM de basura
    setTimeout(() => {
        bala.remove();
    },2000);
});

// generar nave enemigas


setInterval(() => {
  
  let enemigo = document.createElement("div");
  enemigo.classList.add("enemigo");
  enemigo.style.left = Math.floor(Math.random() * 100) + "vw";
  enemigo.style.top = "-80px";
  document.querySelector(".container").appendChild(enemigo);

  let moverEnemigo = setInterval(() => {
    let topActual = parseInt(enemigo.style.top);
    if (isNaN(topActual)) topActual = -80;
    enemigo.style.top = (topActual + 5) + "px";
     
    if (topActual > window.innerHeight) {
      
      enemigo.remove();
      
   //   clearInterval(moverEnemigo);
    //  lives--;
      live.textContent = lives;
    //  if (lives <= 0) {
    //    alert('Game Over');
     //   location.reload();
   //   }
    }
     
  }, 40);
     
}, 1500);

// Detección de colisiones entre balas y enemigos
setInterval(() => {
  let balas = document.querySelectorAll(".bala");
  let enemigos = document.querySelectorAll(".enemigo");

  balas.forEach(bala => {
    let rectBala = bala.getBoundingClientRect();
    enemigos.forEach(enemigo => {
      let rectEnemigo = enemigo.getBoundingClientRect();

      if (
        rectBala.left < rectEnemigo.right &&
        rectBala.right > rectEnemigo.left &&
        rectBala.top < rectEnemigo.bottom &&
        rectBala.bottom > rectEnemigo.top
      ) {
        let explosion = document.createElement("div");
        explosion.classList.add("explosion");
        explosion.style.left = rectEnemigo.left + "px";
        explosion.style.top = rectEnemigo.top + "px";
        document.querySelector(".container").appendChild(explosion);

        explosionAudio.play();
        bala.remove();
        enemigo.remove();

        setTimeout(() => explosion.remove(), 500);
      }
    });
  });
}, 40);

      
