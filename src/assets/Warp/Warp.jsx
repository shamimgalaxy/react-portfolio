import {useEffect} from "react";
import "./Warp.scss"; 

export default function warpSpeed(){
   const canvasRef = useRef(null);
   const rafRef = useRef(null);


   useEffect(()=>{

   const canvas = canvasRef.current;
   if(!canvas) return;

   const ctx = canvas.getContext("2d",{alpha:true});
   if(!ctx) return;

   let w=0;
   let h=0;

   const resize = ()=>{
    w= canvas.width=window.innerWidth;
    h=canvas.height=window.innerHeight;
   }

   resize();

   let xMod=0;
   let yMod=0;
   let warpSpeed=0;
  
   const setWarp = (on) => (warpSpeed = on ? 1 : 0);

   function Star(){
     this.x= Math.random()*w;
     this.y=Math.random()*h;
    this.c=0;   }

    Star.prototype.updateColor= function(){
        this.c=Math.min(255, this.c+5);
    }

    Star.prototype.updatePos= function(){
        const speedMult= warpSpeed ? 0.028 : 0.02;
        const cx= w/2;
        const cy=h/2;

        this.x += xMod
    }
})
}