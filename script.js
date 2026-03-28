// Theme Change
let hour = new Date().getHours();
if (hour >= 10 && hour <= 12) {
  document.body.style.background = "white";
} else {
  document.body.style.background = "black";
  document.body.style.color = "white";
}

// Comment System
function addComment() {
  let text = document.getElementById("commentInput").value;
  let city = document.getElementById("cityInput").value || "Unknown";

  let regex = /[^a-zA-Z0-9 ]/;

  if (regex.test(text)) {
    alert("Special characters not allowed");
    return;
  }

  let div = document.createElement("div");

  div.innerHTML = `
    <p>${text}</p>
    <small>${city}</small><br>
    👍 <span class="like">0</span>
    👎 <span class="dislike">0</span><br>
    <button onclick="like(this)">Like</button>
    <button onclick="dislike(this)">Dislike</button>
    <button onclick="translateComment()">🌐 Translate</button>
  `;

  document.getElementById("comments").appendChild(div);

  document.getElementById("commentInput").value = "";
}

// Like
function like(btn) {
  let count = btn.parentElement.querySelector(".like");
  count.innerText++;
}

// Dislike
function dislike(btn) {
  let count = btn.parentElement.querySelector(".dislike");
  count.innerText++;

  if (count.innerText >= 2) {
    btn.parentElement.remove();
  }
}

// Translate (Demo)
function translateComment() {
  alert("Translation feature (Demo)");
}

// Video Download
let downloads = 0;
function downloadVideo() {
  if (downloads >= 1) {
    alert("Upgrade to Premium!");
  } else {
    downloads++;
    alert("Video Downloaded (Demo)");
  }
}

// Premium Payment (Demo)
function buyPremium() {
  alert("Payment Successful (Demo)");
}

// OTP (Demo)
function sendOTP() {
  alert("OTP sent to your email/mobile (Demo)");
}

// Video Gesture (Basic)
let video = document.getElementById("video");
video.addEventListener("click", function () {
  if (video.paused) {
    video.play();
  } else {
    video.pause();
  }
});