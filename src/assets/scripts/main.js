/**
 * Import dependencies from node_modules
 * see commented examples below
 */

// import 'some-node-module';
// import SomeModule from 'some-node-module';

import { gsap } from "gsap";
    
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


import "@fontsource/poppins/400.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";


/**
 * Write any other JavaScript below
 */

// Aparece .card con scrollTrigger lentamente y una tras otra

gsap.from(".js-card", {
  scrollTrigger: {
    trigger: ".js-card",
    start: "top 80%",
  },
  y: 40,
  opacity: 0,
  duration: 0.6,
  stagger: 0.2
});

//Lo mismo que con .card pero único para .card-travel

gsap.from(".card-travel", {
  scrollTrigger: {
    trigger: ".card-travel",
    start: "top 80%",
  },
  y: 40,
  opacity: 0,
  duration: 0.6,
  stagger: 0.2
});
