// Higher-Order Function: accepts a callback to render progress
function createProgressUpdater(callback) {
  return function (progress) {
    if (progress > 100) progress = 100;
    callback(progress);
  };
}

// Callback: prints progress bar in terminal
function renderProgress(progress) {
  const width = 20; // total bar width
  const filled = Math.round((progress / 100) * width);
  const bar = "█".repeat(filled) + "-".repeat(width - filled);
  process.stdout.clearLine(0);   // clear current line
  process.stdout.cursorTo(0);    // move cursor to start
  process.stdout.write(`[${bar}] ${progress}%`);
}

// Use HOF
const progressUpdater = createProgressUpdater(renderProgress);

// Simulate progress
let progress = 0;
const interval = setInterval(() => {
  progress += 5;
  progressUpdater(progress);
  if (progress >= 100) {
    clearInterval(interval);
    console.log("\n✅ Done!");
  }
}, 200);