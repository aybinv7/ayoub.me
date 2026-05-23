<script setup lang="ts">
const canvas = ref<HTMLCanvasElement | null>(null);

let frame = 0;
let resizeObserver: ResizeObserver | undefined;
let themeObserver: MutationObserver | undefined;

const r180 = Math.PI;
const r90 = Math.PI / 2;
const r15 = Math.PI / 12;
const minBranch = 30;
const segmentLength = 6;

const polarToCart = (x: number, y: number, length: number, angle: number) => [
  x + length * Math.cos(angle),
  y + length * Math.sin(angle),
];

const randomMiddle = () => Math.random() * 0.6 + 0.2;

const getStroke = () => {
  const isDark = document.documentElement.classList.contains("dark");
  const isCompact = window.innerWidth < 640;

  if (isCompact) {
    return isDark ? "rgba(248,248,248,0.1)" : "rgba(10,10,10,0.08)";
  }

  return isDark ? "rgba(248,248,248,0.16)" : "rgba(10,10,10,0.14)";
};

const setupCanvas = (node: HTMLCanvasElement) => {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;
  node.style.width = `${width}px`;
  node.style.height = `${height}px`;
  node.width = width * dpr;
  node.height = height * dpr;

  const ctx = node.getContext("2d");

  if (!ctx) {
    return null;
  }

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, height, width };
};

const start = () => {
  const node = canvas.value;

  if (!node) {
    return;
  }

  const setup = setupCanvas(node);

  if (!setup) {
    return;
  }

  cancelAnimationFrame(frame);

  const { ctx, height, width } = setup;
  let lastTime = performance.now();
  let steps: Array<() => void> = [];
  let previousSteps: Array<() => void> = [];

  ctx.clearRect(0, 0, width, height);
  ctx.lineWidth = 1;
  ctx.strokeStyle = getStroke();
  ctx.lineCap = "round";

  const step = (x: number, y: number, angle: number, counter: { value: number } = { value: 0 }) => {
    const length = Math.random() * segmentLength;
    counter.value += 1;

    const [nx, ny] = polarToCart(x, y, length, angle);

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(nx, ny);
    ctx.stroke();

    const nextA = angle + Math.random() * r15;
    const nextB = angle - Math.random() * r15;

    if (nx < -100 || nx > width + 100 || ny < -100 || ny > height + 100) {
      return;
    }

    const rate = counter.value <= minBranch ? 0.8 : 0.5;

    if (Math.random() < rate) {
      steps.push(() => step(nx, ny, nextA, counter));
    }

    if (Math.random() < rate) {
      steps.push(() => step(nx, ny, nextB, counter));
    }
  };

  steps = [
    () => step(randomMiddle() * width, -5, r90),
    () => step(randomMiddle() * width, height + 5, -r90),
    () => step(-5, randomMiddle() * height, 0),
    () => step(width + 5, randomMiddle() * height, r180),
  ];

  if (width < 640) {
    steps = steps.slice(0, 2);
  }

  const draw = () => {
    if (performance.now() - lastTime < 1000 / 40) {
      frame = requestAnimationFrame(draw);
      return;
    }

    previousSteps = steps;
    steps = [];
    lastTime = performance.now();

    if (!previousSteps.length) {
      return;
    }

    previousSteps.forEach((run) => {
      if (Math.random() < 0.5) {
        steps.push(run);
      } else {
        run();
      }
    });

    frame = requestAnimationFrame(draw);
  };

  frame = requestAnimationFrame(draw);
};

onMounted(() => {
  const node = canvas.value;

  if (!node) {
    return;
  }

  resizeObserver = new ResizeObserver(() => start());
  resizeObserver.observe(document.documentElement);

  themeObserver = new MutationObserver(() => start());
  themeObserver.observe(document.documentElement, {
    attributeFilter: ["class"],
    attributes: true,
  });

  start();
});

onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  resizeObserver?.disconnect();
  themeObserver?.disconnect();
});
</script>

<template>
  <div
    class="pointer-events-none fixed inset-0 print:hidden"
    style="
      z-index: 0;
      mask-image: radial-gradient(circle, transparent, black);
      -webkit-mask-image: radial-gradient(circle, transparent, black);
    "
    aria-hidden="true"
  >
    <canvas ref="canvas" />
  </div>
</template>
