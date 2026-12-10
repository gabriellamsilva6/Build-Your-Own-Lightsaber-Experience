console.log("JavaScript is linked and ready to go!");

function orangeInfo() {
  document.getElementById("orange").src = "images2/lore/orangelore.png";
  document.getElementById("click").play();
}
function redInfo() {
  document.getElementById("red").src = "images2/lore/redlore.png";
  document.getElementById("click").play();
}
function purpleInfo() {
  document.getElementById("purple").src = "images2/lore/purplelore.png";
  document.getElementById("click").play();
}
function greenInfo() {
  document.getElementById("green").src = "images2/lore/greenlore.png";
  document.getElementById("click").play();
}
function blueInfo() {
  document.getElementById("blue").src = "images2/lore/bluelore.png";
  document.getElementById("click").play();
}
function yellowInfo() {
  document.getElementById("yellow").src = "images2/lore/yellowlore.png";
  document.getElementById("click").play();
}
function whiteInfo() {
  document.getElementById("white").src = "images2/lore/whitelore.png";
  document.getElementById("click").play();
}

function goToBuildpage() {
  document.getElementById("click").play();
  
  setTimeout(function () {
     window.location.href = "../index.html";
  }, 1500);
}
