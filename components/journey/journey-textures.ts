import * as THREE from "three";

type Surface =
  | "bark"
  | "wood"
  | "stone"
  | "fabric"
  | "wicker"
  | "net"
  | "label";

/** Small, locally generated surface maps; no remote model or texture requests. */
export function createJourneyTexture(surface: Surface) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext("2d");
  if (!context) return null;
  let seed = 1937;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const c = context;
  if (surface === "label") {
    c.fillStyle = "#f4eedc";
    c.fillRect(0, 0, 256, 256);
    c.strokeStyle = "#8c9c75";
    c.lineWidth = 2;
    c.strokeRect(15, 15, 226, 226);
    c.textAlign = "center";
    c.fillStyle = "#344e41";
    c.font = "bold 35px Georgia";
    c.fillText("Ocaklar", 128, 102);
    c.font = "15px Arial";
    c.fillText("ZEYTİNYAĞI", 128, 146);
    c.beginPath();
    c.moveTo(103, 190);
    c.quadraticCurveTo(130, 155, 156, 174);
    c.stroke();
  } else if (surface === "net") {
    c.clearRect(0, 0, 256, 256);
    c.strokeStyle = "#78875c";
    c.lineWidth = 2;
    for (let i = 0; i <= 256; i += 16) {
      c.beginPath();
      c.moveTo(i, 0);
      c.lineTo(i, 256);
      c.moveTo(0, i);
      c.lineTo(256, i);
      c.stroke();
    }
  } else {
    c.fillStyle = surface === "stone" ? "#d3d2cb" : "#e5dfd1";
    c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 3500; i++) {
      const shade = 60 + Math.floor(random() * 150);
      c.fillStyle = `rgba(${shade},${shade},${shade},${surface === "stone" ? 0.3 : 0.07})`;
      const size = surface === "stone" ? 1 + random() * 3 : 1;
      c.fillRect(random() * 256, random() * 256, size, size);
    }
    if (surface === "stone") {
      c.strokeStyle = "#a8a79b";
      c.lineWidth = 0.6;
      for (let i = 0; i < 18; i++) {
        c.beginPath();
        const x = random() * 256,
          y = random() * 256;
        c.moveTo(x, y);
        c.lineTo(x + random() * 25, y + random() * 10);
        c.stroke();
      }
    } else if (surface === "fabric" || surface === "wicker") {
      const spacing = surface === "fabric" ? 4 : 12;
      for (let y = 0; y < 256; y += spacing) {
        c.strokeStyle = y % (spacing * 2) === 0 ? "#b3a996" : "#f6f1e7";
        c.lineWidth = surface === "fabric" ? 1 : 5;
        c.beginPath();
        c.moveTo(0, y);
        c.lineTo(256, y);
        c.stroke();
      }
      c.strokeStyle = "#b6ab95";
      c.lineWidth = surface === "fabric" ? 0.7 : 3;
      for (let x = 0; x < 256; x += spacing) {
        c.beginPath();
        c.moveTo(x, 0);
        c.lineTo(x, 256);
        c.stroke();
      }
    } else {
      for (let i = 0; i < 140; i++) {
        const x = random() * 256;
        c.strokeStyle = `rgba(70,54,36,${0.08 + random() * 0.25})`;
        c.lineWidth = 0.3 + random() * 2;
        c.beginPath();
        c.moveTo(x, 0);
        c.bezierCurveTo(
          x + random() * 12,
          80,
          x - random() * 14,
          175,
          x + random() * 6,
          256,
        );
        c.stroke();
      }
      if (surface === "bark") {
        for (let i = 0; i < 22; i++) {
          c.fillStyle = "#746452";
          c.beginPath();
          c.ellipse(
            random() * 256,
            random() * 256,
            1 + random() * 2,
            6 + random() * 15,
            0.15,
            0,
            Math.PI * 2,
          );
          c.fill();
        }
      }
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  if (surface === "bark") {
    texture.repeat.set(2, 2);
    texture.center.set(0.5, 0.5);
    texture.rotation = Math.PI / 2;
  }
  if (surface === "fabric") texture.repeat.set(3, 3);
  texture.anisotropy = 4;
  return texture;
}
