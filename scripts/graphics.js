//Graphics object
export const graphics = {
    //Canvas and ctx
    canvas: document.getElementById("canvas"),
    ctx: document.getElementById("canvas").getContext("2d"),

    //Displayed size
    displayedWidth: 160,
    displayedHeight: 90,

    //Background colour
    backgroundColour: "lightblue",

    tick: function() {
        //Reset background
        this.ctx.fillRect(0, 0, this.displayedHeight, this.displayedHeight);

        //Call all other draw functions
    },

    resize: function() {
        //Set canvas size
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;

        //Calculate scale
        const scaleX = window.innerWidth / this.displayedWidth;
        const scaleY = window.innerHeight / this.displayedHeight;
        const scale = Math.min(scaleX, scaleY);

        //Calculate offset
        const offsetX = (window.innerWidth - (this.displayedWidth * scaleX)) / 2;
        const offsetY = (window.innerHeight - (this.displayedHeight * scaleY)) / 2;

        //Transform canvas
        this.ctx.transform(
            scale, 0,
            0, scale,
            offsetX, offsetY
        );
    }
};