console.log("JavaScript is linked and ready to go!");

// the chosen ligthsabers
function firstCircle() {
  document.getElementById("sound-smooth").play();
  document.getElementById("sound-selection").src =
    "images/star-wars-star-travel (2).png";
}
function secondCircle() {
  document.getElementById("sound-normal").play();
  document.getElementById("sound-selection").src =
    "images/full-scale-travel.png";
}
function thirdCircle() {
  document.getElementById("sound-sharp").play();
  document.getElementById("sound-selection").src =
    "images/hyperspace+starfield.png";
}
function fourthCircle() {
  document.getElementById("sound-double").play();
  document.getElementById("sound-selection").src = "images/modern-travel.png";
}

function addDookuSaber() {
  document.getElementById("lightsaber-selection").src =
    "images/lightsabers/DookuStyle.png";
  document.getElementById("click").play();
}

function addAnakinSaber() {
  document.getElementById("lightsaber-selection").src =
    "images/lightsabers/AnakinStyle.png";
  document.getElementById("click").play();
}

function addVaderSaber() {
  document.getElementById("lightsaber-selection").src =
    "images/lightsabers/Vader.png";
  document.getElementById("click").play();
}

function addDoubleSaber() {
  document.getElementById("lightsaber-selection").src =
    "images/lightsabers/DoubleBlade.png";
  document.getElementById("click").play();
}

function addOrange() {
  document.getElementById("crystal-selection").src =
    "images/kyber-crystals/OrangeLightsaberCrystal.png";
  document.getElementById("click").play();
}
function addRed() {
  document.getElementById("crystal-selection").src =
    "images/kyber-crystals/RedLightsaberCrystal.png";
  document.getElementById("click").play();
}
function addPurple() {
  document.getElementById("crystal-selection").src =
    "images/kyber-crystals/Purplecrystal.png";
  document.getElementById("click").play();
}
function addGreen() {
  document.getElementById("crystal-selection").src =
    "images/kyber-crystals/GreenKyber.png";
  document.getElementById("click").play();
}
function addBlue() {
  document.getElementById("crystal-selection").src =
    "images/kyber-crystals/BlueLightsaberCrystal.png";
  document.getElementById("click").play();
}
function addYellow() {
  document.getElementById("crystal-selection").src =
    "images/kyber-crystals/YellowLightsaberCrystal.png";
  document.getElementById("click").play();
}
function addWhite() {
  document.getElementById("crystal-selection").src =
    "images/kyber-crystals/WhiteLightsaberCrystal.png";
  document.getElementById("click").play();
}

function restartChoices() {
  document.getElementById("click").play();

  setTimeout(function () {
    location.reload();
  }, 2000);
}
function goToKyberPage() {
  document.getElementById("click").play();

  setTimeout(function () {
    window.location.href = "./kyber page/crystal.html";
  }, 100);
}
