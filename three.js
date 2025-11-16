// const randomcolor=function(){
//     const hex="0123456789ABCDEF";
//     let color='#';
//     for(let i=0; i<6;i++){
//         color +=hex[Math.floor(Math.random()*10)];
//     }
//     return color;
// };
// let interval;
// const startchanging=function(){
//     document.body.style.background=randomcolor();
// interval=setInterval(startchanging,2000)
// console.log("hi")

// }
// const stopchanging=function(){
// clearInterval(interval)
//     console.log("stop")
    
// }

// document.querySelector('#start').
//     addEventListener('click',startchanging);
    

// document.querySelector('#start').
// addEventListener('click',stopchanging);    

// helper: returns a random hex color like "#A1B2C3"
//function randomColor() {
//   const hex = "0123456789ABCDEF";
//   let color = "#";
//   for (let i = 0; i < 6; i++) {
//     color += hex[Math.floor(Math.random() * 16)]; // use 16 to include A-F
//     // alternatively: color += hex[Math.floor(Math.random() * hex.length)];
//   }
//   return color;
// }

// let intervalId = null; // store the interval id in outer scope so both functions can access it

// function startChanging() {
//   if (intervalId !== null) return; // already running — do nothing
//   // change immediately
//   document.body.style.background = randomColor();
//   // then change every 2 seconds
//   intervalId = setInterval(() => {
//     document.body.style.background = randomColor();
//   }, 2000);
//   console.log("started");
// }

// function stopChanging() {
//   if (intervalId === null) return; // not running — nothing to stop
//   clearInterval(intervalId);
//   intervalId = null;
//   console.log("stopped");
// }

// document.querySelector('#start').addEventListener('click', startChanging);
// document.querySelector('#stop').addEventListener('click', stopChanging);


const randomcolor=function(){
    const hex="0123456789ABCDEF";
    let color='#';
    for(let i=0;i<6;i++){
        color +=hex[Math.floor(Math.random()*16)];
    }
    return color;
}
let interval=null;
const startchanging=function(){
    document.body.style.background=randomcolor();
    if(!interval){
        interval=setInterval(()=>{
            document.body.style.background=randomcolor();
            console.log("hi");
            
        },2000);
    }
};

const stopchanging=function(){
    clearInterval(interval);
    console.log("stop")
}
document.querySelector('#start').addEventListener('click',startchanging)

document.querySelector('#stop').addEventListener('click',stopchanging);