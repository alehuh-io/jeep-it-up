document.addEventListener("DOMContentLoaded", () => {
  const prompt = document.querySelector('.prompt');
  prompt.textContent = 'Jeep it up!';
});

// Create a "close" button and append it to each list item
var myNodelist = document.getElementsByTagName("LI");
var i;
for (i = 0; i < myNodelist.length; i++) {
  var span = document.createElement("SPAN");
  var txt = document.createTextNode("\u00D7");
  span.className = "close";
  span.appendChild(txt);
  myNodelist[i].appendChild(span);

    // Check button
    var spanCheck = document.createElement("SPAN");
    var txtCheck = document.createTextNode("✔");
    spanCheck.className = "check";
    spanCheck.appendChild(txtCheck);
    myNodelist[i].appendChild(spanCheck);
  
}

// Click on a close button to hide the current list item
var close = document.getElementsByClassName("close");
for (i = 0; i < close.length; i++) {
  close[i].onclick = function () {
    var div = this.parentElement;
    div.style.display = "none";
  };
}

// Check button click handler
var check = document.getElementsByClassName("check");
for (i = 0; i < check.length; i++) {
  check[i].onclick = function () {
    var li = this.parentElement;
    li.classList.add("checked");
    li.parentNode.appendChild(li);
  };
}

// Strike-through on list item click (optional if you have check buttons)
var list = document.querySelector("ul");
list.addEventListener("click", function (ev) {
    if (ev.target.tagName === "LI") {
      ev.target.classList.toggle("checked");
  
      // Move to bottom if checked
      if (ev.target.classList.contains("checked")) {
        ev.target.parentElement.appendChild(ev.target); // move to bottom
      }
    }
  });

// Create a new list item when clicking on the "Add" button
function newElement() {
  var li = document.createElement("li");
  var inputValue = document.getElementById("myInput").value;
  var t = document.createTextNode(inputValue);
  li.appendChild(t);
  if (inputValue === "") {
    alert("You must write something!");
    return;
  } else {
    document.getElementById("todos").appendChild(li);
    document.getElementById("myInput").value = "";
  }
  
  // close
  var span = document.createElement("SPAN");
  var txt = document.createTextNode("\u00D7");
  span.className = "close";
  span.appendChild(txt);
  li.appendChild(span);

    //check
  var spanCheck = document.createElement("SPAN");
  var txtCheck = document.createTextNode("✔"); // checkmark
  spanCheck.className = "check";
  spanCheck.appendChild(txtCheck);
  li.appendChild(spanCheck);

  // Attach close functionality to new item
  span.onclick = function () {
    var div = this.parentElement;
    div.style.display = "none";
  };

  // Attach check functionality to new item
  spanCheck.onclick = function () {
    var li = this.parentElement;
    li.classList.toggle("checked");
    li.parentNode.appendChild(li);
  };

}

const minuteDisplay = document.getElementById("minuteDisplay");
const secondDisplay = document.getElementById("secondDisplay");
const bayadBtn = document.getElementById("bayadBtn");
const controlBtns = document.getElementById("controlBtns");
const timeSetter = document.getElementById("timeSetter");

const minUp = document.getElementById("minUp");
const minDown = document.getElementById("minDown");
const secUp = document.getElementById("secUp");
const secDown = document.getElementById("secDown");
const timer = document.getElementById("timer");

let minutes = 25;
let seconds = 0;

// Update timer display
function updateTimerDisplay() {
  const m = String(minutes).padStart(2, "0");
  const s = String(seconds).padStart(2, "0");
  timer.textContent = `${m}:${s}`;
  minuteDisplay.textContent = m;
  secondDisplay.textContent = s;
}

minUp.addEventListener("click", () => {
  minutes = Math.min(minutes + 5, 59);
  updateTimerDisplay();
});

minDown.addEventListener("click", () => {
  minutes = Math.max(minutes - 5, 0);
  updateTimerDisplay();
});

secUp.addEventListener("click", () => {
  seconds = Math.min(seconds + 5, 59);
  updateTimerDisplay();
});

secDown.addEventListener("click", () => {
  seconds = Math.max(seconds - 5, 0);
  updateTimerDisplay();
});

bayadBtn.addEventListener("click", () => {
  timeSetter.style.display = "none";
  controlBtns.style.display = "block";
});
