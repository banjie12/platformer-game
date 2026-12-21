import { ticking } from "./ticking.js";

//Start the game
ticking.lastTime = performance.now();
ticking.attemptTick();