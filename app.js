let canvas = document.getElementById("drawing-board");
let toolbar = document.getElementById("toolbar");
let ctx = canvas.getContext("2d");

const canvasoffsetX = canvas.offsetLeft;
const canvasoffsetY = canvas.offsetTop;

canvas.width = window.innerWidth-canvasoffsetX;
canvas.height= window.innerHeight-canvasoffsetY;

let isPainting = false;
let lineWidth = 5;

toolbar.addEventListener("click",(e)=>{
    if(e.target.id === 'clear')
    {
        ctx.clearRect(0,0,canvas.width,canvas.height);
    }
})

toolbar.addEventListener("change",(e)=>{
    if(e.target.id === 'stroke')
    {
        ctx.strokeStyle=e.target.value;
    }

    if(e.target.id === "lineWidth")
    {
        lineWidth=e.target.value;
    }
})


const draw = (e)=>{
    if(!isPainting)
    {
        return;
    }
    ctx.lineWidth=lineWidth;
    ctx.lineCap = 'round';

    ctx.lineTo(e.clientX - canvasoffsetX,e.clientY);
    ctx.stroke();
}

canvas.addEventListener("mousedown",(e)=>{
    isPainting=true;
})

canvas.addEventListener("mouseup",(e)=>{
    isPainting=false;
    ctx.stroke();
    ctx.beginPath();
})

canvas.addEventListener("mousemove",draw)





