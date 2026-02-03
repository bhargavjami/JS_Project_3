const scale = 10;

// ******Picture Class******
class Picture {
  constructor(width, height, pixels) {
    this.width = width;
    this.height = height;
    this.pixels = pixels;
  }

  static empty(w, h, color) {
    return new Picture(w, h, new Array(w * h).fill(color));
  }

  pixel(x, y) {
    return this.pixels[x + y * this.width];
  }

  draw(pixels) {
    let copy = this.pixels.slice();
    for (let p of pixels) {
      copy[p.x + p.y * this.width] = p.color;
    }
    return new Picture(this.width, this.height, copy);
  }
}

// ******Draw Picture******
function drawPicture(pic, canvas) {
  canvas.width = pic.width * scale;
  canvas.height = pic.height * scale;
  let cx = canvas.getContext("2d");

  for (let y = 0; y < pic.height; y++) {
    for (let x = 0; x < pic.width; x++) {
      cx.fillStyle = pic.pixel(x, y);
      cx.fillRect(x * scale, y * scale, scale, scale);
    }
  }
}

// ******State******
let state = {
  picture: Picture.empty(40, 30, "#ffffff"),
  color: "#000000",
  tool: "draw"
};

// ******Canvas******
let canvas = document.createElement("canvas");
drawPicture(state.picture, canvas);

// ******Mouse Draw******
canvas.addEventListener("mousedown", e => {
  let rect = canvas.getBoundingClientRect();
  let x = Math.floor((e.clientX - rect.left) / scale);
  let y = Math.floor((e.clientY - rect.top) / scale);

  drawPixel(x, y);
});

// ******Draw Pixel******
function drawPixel(x, y) {
  let drawn = [{x, y, color: state.color}];
  state.picture = state.picture.draw(drawn);
  drawPicture(state.picture, canvas);
}

// ******Controls******
let colorPicker = document.createElement("input");
colorPicker.type = "color";
colorPicker.onchange = () => state.color = colorPicker.value;

let saveBtn = document.createElement("button");
saveBtn.textContent = "💾 Save";
saveBtn.onclick = () => {
  let link = document.createElement("a");
  link.download = "pixelart.png";
  link.href = canvas.toDataURL();
  link.click();
};

let clearBtn = document.createElement("button");
clearBtn.textContent = "🧹 Clear";
clearBtn.onclick = () => {
  state.picture = Picture.empty(40, 30, "#ffffff");
  drawPicture(state.picture, canvas);
};

// ******Add to page******
let app = document.getElementById("app");
app.appendChild(canvas);

let controls = document.createElement("div");
controls.className = "controls";
controls.appendChild(colorPicker);
controls.appendChild(saveBtn);
controls.appendChild(clearBtn);

app.appendChild(controls);
