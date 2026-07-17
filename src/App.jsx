import React,{useEffect} from "react";
import gsap from "gsap";
import {ScrollTrigger, ScrollSmoother , SplitText} from "gsap/all";


const App = () => {
  useEffect(() => {
    ScrollSmoother.create({
      smooth: 1,
      effects: true,
      normaLizeScroll: true,
    });
    ScrollTrigger.refresh();
  }, []);

  return (
    <>
    
    </>
  )

}

export default App

