import {ClockChar} from './clock.js';


// Get the canvas
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

//smallerDimension is the size of the smaller side of the window
var ClockSize;
setClockSize();

let ClockChar1 = new ClockChar(canvas.width/2, canvas.height/2, ClockSize, "#00FF00");
//drawRectangle();

ClockChar1.set("9");
ClockChar1.draw(ctx);




window.addEventListener('resize', () => {
    setClockSize();
    ClockChar1.update_clock_size(ClockSize);  
    ClockChar1.coord_x = canvas.width/2
    ClockChar1.coord_y = canvas.height/2,
    ClockChar1.draw(ctx);
});


function setClockSize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    ClockSize = Math.min(canvas.width/3, canvas.height/5);
}