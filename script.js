
const SECRET_CODE = "1432";

let entered = "";

const welcomeScreen = document.getElementById("welcomeScreen");
const loginScreen = document.getElementById("loginScreen");
const surpriseScreen = document.getElementById("surpriseScreen");
const noScreen = document.getElementById("noScreen");
const celebrationScreen = document.getElementById("celebrationScreen");
const birthdayScreen = document.getElementById("birthdayScreen");
const letterScreen = document.getElementById("letterScreen");
const memoriesScreen = document.getElementById("memoriesScreen");

const dots = [...document.querySelectorAll(".pin-dot")];

const hint = document.getElementById("hint");
const toast = document.getElementById("toast");


// SHOW ONLY SELECTED PAGE
function showScreen(screen) {

  const allScreens = [
    welcomeScreen,
    loginScreen,
    surpriseScreen,
    noScreen,
    celebrationScreen,
    birthdayScreen,
    letterScreen,
    memoriesScreen
  ];

  allScreens.forEach(page => {
    page.classList.add("hidden");
  });

  screen.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


// SHOW MESSAGE
function showToast(message) {

  toast.textContent = message;

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 1800);

}


// UPDATE PASSWORD DOTS
function updateDots() {

  dots.forEach((dot, index) => {

    dot.classList.toggle(
      "filled",
      index < entered.length
    );

  });

}


// OPEN SPECIAL SURPRISE PAGE
function openSurprise() {

  entered = "";
  updateDots();

  showScreen(surpriseScreen);

  makeHearts();

}


// CHECK PASSWORD
function checkCode() {

  if (entered === SECRET_CODE) {

    openSurprise();

  } else {

    hint.textContent =
      "Oops! Try again, Shoniii 💗";

    entered = "";

    updateDots();

    showToast("Wrong code. Try once more 🌸");

  }

}


// FIRST PAGE TO PASSWORD PAGE
document.getElementById("readButton")
.addEventListener("click", () => {

  showScreen(loginScreen);

});


// BACK TO FIRST PAGE
document.getElementById("backToWelcome")
.addEventListener("click", () => {

  showScreen(welcomeScreen);

  entered = "";

  updateDots();

  hint.textContent = "A little secret between us 💗";

});


// PASSWORD KEYPAD
document.querySelectorAll("[data-key]")
.forEach(button => {

  button.addEventListener("click", () => {

    const key = button.dataset.key;

    if (key === "clear") {

      entered = entered.slice(0, -1);

    }

    else if (key === "enter") {

      if (entered.length === 4) {

        checkCode();

      } else {

        showToast("Enter all 4 numbers first 💗");

      }

    }

    else if (entered.length < 4) {

      entered += key;

      if (entered.length === 4) {

        setTimeout(checkCode, 180);

      }

    }

    updateDots();

  });

});


// KEYBOARD SUPPORT
document.addEventListener("keydown", event => {

  if (loginScreen.classList.contains("hidden")) {
    return;
  }

  if (/^[0-9]$/.test(event.key) && entered.length < 4) {

    entered += event.key;

    updateDots();

    if (entered.length === 4) {
      setTimeout(checkCode, 180);
    }

  }

  else if (event.key === "Backspace") {

    entered = entered.slice(0, -1);

    updateDots();

  }

  else if (event.key === "Enter" && entered.length === 4) {

    checkCode();

  }

});


// YES BUTTON: OPEN CELEBRATION PAGE
document.getElementById("yesButton")
.addEventListener("click", () => {

  showScreen(celebrationScreen);

  makeHearts();

});


// NO BUTTON: OPEN FUNNY NO PAGE
document.getElementById("noButton")
.addEventListener("click", () => {

  showScreen(noScreen);

  makeHearts();

});


// GO BACK FROM NO PAGE
document.getElementById("goBackYesButton")
.addEventListener("click", () => {

  showScreen(surpriseScreen);

});


// LET'S CELEBRATE BUTTON
document.getElementById("celebrateButton")
.addEventListener("click", () => {

  openBirthday();

});


// OPEN BIRTHDAY PAGE
function openBirthday() {

  showScreen(birthdayScreen);

  makeHearts();

}


// OPEN LETTER
document.getElementById("letterButton")
.addEventListener("click", () => {

  showScreen(letterScreen);

  makeHearts();

});


// BACK TO BIRTHDAY
document.getElementById("backButton")
.addEventListener("click", () => {

  showScreen(birthdayScreen);

});


// OPEN BEAUTIFUL MEMORIES PAGE
document.getElementById("memoriesButton")
.addEventListener("click", () => {

  showScreen(memoriesScreen);

  makeHearts();

});


// BACK TO LETTER FROM MEMORIES
document.getElementById("memoriesBackButton")
.addEventListener("click", () => {

  showScreen(letterScreen);

});


// FLOATING HEARTS
function makeHearts() {

  for (let i = 0; i < 16; i++) {

    setTimeout(() => {

      const heart = document.createElement("span");

      heart.className = "float-heart";

      heart.textContent = ["♥", "♡", "✿", "✨"][
        Math.floor(Math.random() * 4)
      ];

      heart.style.left =
        Math.random() * 100 + "vw";

      heart.style.fontSize =
        (14 + Math.random() * 18) + "px";

      heart.style.animationDuration =
        (4 + Math.random() * 3) + "s";

      document.body.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 7500);

    }, i * 180);

  }

}
