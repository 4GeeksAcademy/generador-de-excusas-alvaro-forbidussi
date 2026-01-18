import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
let who = ['Alvaro', 'My Dad', 'My Mom', 'Arianna', 'My brother'];
let action = ['dropped', 'ate', 'burned', 'forgot to take', 'missed'];
let what = ['the gift', 'my cake', 'my food', 'my phone', 'the subway' ];
let when = ['while we were walking', 'In my birthday', 'when I left to work', 'when I left for training', 'when I were at Madrid'];

let randomWho = Math.floor (Math.random() * who.length);
let randomAction = Math.floor (Math.random() * action.length);
let randomWhat = Math.floor (Math.random() * what.length);
let randomWhen = Math.floor (Math.random() * when.length);

document.getElementById("excusa").innerHTML = `${who[randomWho]} ${action[randomAction]} ${what[randomWhat]} ${when[randomWhen]}`

};