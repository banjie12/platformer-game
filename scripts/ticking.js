import { graphics } from "./graphics.js"

//Ticking object
export const ticking = {
    //Timing and ticking variables - determine when a tick should be run 
    totalTime: 0,
    lastTime: null,
    tickCount: 0,
    ticksPerSecond: 25,

    //Attempt tick function - update variables, figure out whether a tick should be run
    attemptTick: function() {
        //Calculate total time - helps figure out if a tick should be ran
        const time = performance.now();
        const timeElapsed = Math.min(1000 / this.ticksPerSecond, time - this.totalTime); //Prevents the game from attempting to run more than 1 tick in a row after a lag spike
        this.totalTime += timeElapsed;
        this.lastTime = performance.now();

        //Figure out if a tick should be run
        if(this.totalTime >= 1000 / this.ticksPerSecond * this.tickCount) {
            //Run all tick functions
            graphics.tick();

            this.tickCount++;
        }
    }
};