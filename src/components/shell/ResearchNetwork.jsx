import { useEffect, useRef, useState } from "react";

const width = 320;
const height = 240;
const layerTime = 650;
const restTime = 700;
const inputs = [0.9, -0.35, 0.6];

const layers = [3, 5, 4, 2].map((count, column) =>
  Array.from({ length: count }, (_, row) => ({
    x: 22 + column * 92,
    y: 120 + (row - (count - 1) / 2) * 43,
    activation: column === 0 ? inputs[row] : 0,
  })),
);

const edges = layers.slice(0, -1).map((layer, column) => {
  const nextLayer = layers[column + 1];
  const connections = layer.flatMap((from, row) =>
    nextLayer.map((to, index) => {
      const edge = {
        from,
        to,
        weight: Math.sin((column + 1) * 11 + row * 7 + index * 3) * 0.65,
      };
      to.activation += from.activation * edge.weight;
      return edge;
    }),
  );
  for (const node of nextLayer) {
    node.activation = Math.tanh(node.activation);
  }
  return connections;
});

const forwardEnds = edges.length * layerTime;
const backwardStarts = forwardEnds + 220;
const backwardEnds = backwardStarts + forwardEnds;
const cycleTime = backwardEnds + restTime;

function drawDot(context, x, y, radius, color) {
  context.fillStyle = color;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fill();
}

export default function ResearchNetwork() {
  const canvasRef = useRef(null);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = (event) => setPlaying(!event.matches);
    motion.addEventListener("change", updatePreference);
    return () => motion.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!context) return;

    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * scale;
    canvas.height = height * scale;
    context.scale(scale, scale);
    const start = performance.now();
    let frame;

    function draw(now) {
      const elapsed = playing ? (now - start) % cycleTime : forwardEnds;
      const backward = elapsed >= backwardStarts && elapsed < backwardEnds;
      const running = elapsed < forwardEnds || backward;
      const step = (backward ? elapsed - backwardStarts : elapsed) / layerTime;
      const activeColumn = backward
        ? edges.length - 1 - Math.floor(step)
        : Math.floor(step);
      const progress = step % 1;
      const position = backward ? 1 - progress : progress;
      const pulseColor = backward ? "#cf4141" : "#25769b";
      const pulseOpacity = Math.min(progress, 1 - progress, 0.12) / 0.12;

      context.clearRect(0, 0, width, height);
      for (const [column, group] of edges.entries()) {
        for (const { from, to, weight } of group) {
          const active = running && column === activeColumn;
          context.strokeStyle = active && backward ? "#cf414188" : "#527f6866";
          context.beginPath();
          context.moveTo(from.x, from.y);
          context.lineTo(to.x, to.y);
          context.stroke();
          if (!active) continue;

          const signal = Math.abs(weight * from.activation);
          // Each pulse belongs to one edge and fades out before the next layer starts.
          context.globalAlpha = pulseOpacity;
          drawDot(
            context,
            from.x + (to.x - from.x) * position,
            from.y + (to.y - from.y) * position,
            1.3 + Math.min(signal * 5, 2.5),
            pulseColor,
          );
          context.globalAlpha = 1;
        }
      }
      for (const [column, layer] of layers.entries()) {
        const active = running && column === activeColumn + Number(backward);
        for (const { x, y, activation } of layer) {
          drawDot(context, x, y, 3 + Math.abs(activation) * 2, active ? pulseColor : "#407c60");
        }
      }

      if (playing) frame = requestAnimationFrame(draw);
    }

    draw(start);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  return (
    <div className="research-network">
      <canvas ref={canvasRef} width={width} height={height} aria-hidden="true" />
      <button type="button" onClick={() => setPlaying((active) => !active)}>
        {playing ? "Pause network animation" : "Play network animation"}
      </button>
    </div>
  );
}
