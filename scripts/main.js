import { ticking } from "./ticking.js";
import { graphics } from "./graphics.js"

//Resize canvas
graphics.resize();
window.addEventListener("resize", graphics.resize.bind(graphics));

//Start the game
ticking.lastTime = performance.now();
ticking.attemptTick();