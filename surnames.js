let blendBtn = document.getElementById("blendBtn");

blendBtn.addEventListener("click", function() {
  blend();
});

function blend() {
  let output = document.getElementById("output");
  let name = document.getElementById("surname").value;
  let font = document.getElementById("font").value;
  let color = document.getElementById("color").value;
  let size = document.getElementById("size").value;

  output.innerHTML = "";
  
  let changed = document.querySelector('input[name="pos"]:checked').value;

  if (changed == "rev") {
    name = name.split("").reverse().join("");
  }

  let x = 15;
  let y = 15;

  for (let i = 0; i < name.length; i++) {
    let span = document.createElement("span");
    span.innerHTML = name[i];

    span.style.position = "absolute";
    span.style.fontFamily = font;
    span.style.color = color;
    span.style.fontSize = size + "px";

    if (changed == "seq" || changed == "rev") {
      span.style.left = x + "px";
      span.style.top = y + "px";
      x = x + 15;
      y = y + 15;
    }

    if (changed == "rand") {
      span.style.left = Math.random() * 300 + "px";
      span.style.top = Math.random() * 100 + "px";
    }

    output.appendChild(span);
  }
}