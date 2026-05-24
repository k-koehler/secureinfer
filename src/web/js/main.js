// Smooth scroll for anchor links
document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Waitlist form
  initWaitlistForm();

  // Speed game
  initSpeedGame();
});

function initWaitlistForm() {
  const form = document.getElementById('waitlist-form');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const name = document.getElementById('wl-name').value.trim();
    const email = document.getElementById('wl-email').value.trim();
    const phone = document.getElementById('wl-phone').value.trim();

    if (!name || !email) {
      showError('Name and email are required.');
      return;
    }

    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Joining...';
    hideError();

    try {
      const res = await fetch('/api/waitlist/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, timestamp: new Date().toISOString() }),
      });

      if (res.ok) {
        form.style.display = 'none';
        document.getElementById('waitlist-success').classList.add('show');
      } else {
        showError('Something went wrong. Please try again.');
      }
    } catch (err) {
      showError('Something went wrong. Please try again.');
    }

    btn.disabled = false;
    btn.textContent = 'Join Waitlist';
  });
}

function showError(msg) {
  const el = document.getElementById('waitlist-error');
  el.textContent = msg;
  el.classList.add('show');
}

function hideError() {
  const el = document.getElementById('waitlist-error');
  el.classList.remove('show');
}

// Speed game
const MODEL_SPEEDS = {
  'Qwen 3.6 27B (NVFP4)': 63,
  'Qwen 3.6 35B-A3B (NVFP4)': 120,
  'Gemma 4 31B (NVFP4)': 60,
  'Gemma 4 31B Heretic (NVFP4)': 60,
};

const CLOUD_SPEEDS = {
  'Qwen 3.6 27B (NVFP4)': 50,
  'Qwen 3.6 35B-A3B (NVFP4)': 50,
  'Gemma 4 31B (NVFP4)': 50,
  'Gemma 4 31B Heretic (NVFP4)': 50,
};

const SAMPLE_RESPONSES = {
  'Qwen 3.6 27B (NVFP4)': 'The concept of recursive function composition is fundamental to functional programming. When we compose functions, we create new functions by chaining existing ones together. The key insight is that the output of one function becomes the input of the next. This pattern allows us to build complex transformations from simple, well-tested building blocks. In practice, this means we can write code that is both more readable and more maintainable, because each individual function has a single, clear responsibility. The mathematical foundation comes from category theory, where function composition satisfies the associative property and has an identity element.',
  'Qwen 3.6 35B-A3B (NVFP4)': 'Machine learning models have transformed how we approach complex prediction tasks. The key breakthrough has been the ability to learn hierarchical representations directly from data, rather than relying on hand-crafted features. Modern architectures like transformers have pushed this even further by using attention mechanisms to capture long-range dependencies. What makes this particularly powerful is that these models can be fine-tuned for specific tasks with relatively little data, making them practical for real-world applications across domains from healthcare to finance to creative writing.',
  'Gemma 4 31B (NVFP4)': 'The evolution of programming languages reflects our growing understanding of how to abstract away complexity. From assembly language to modern high-level languages, each step has allowed developers to express intent more clearly while the compiler or interpreter handles the details. This trend continues with domain-specific languages, AI-assisted coding, and declarative programming paradigms. The goal remains the same: reduce the gap between what we want the computer to do and what we have to tell it to do. As languages evolve, they carry forward the best ideas from their predecessors while eliminating painful patterns.',
  'Gemma 4 31B Heretic (NVFP4)': 'Distributed systems introduce a fundamental challenge: how do you coordinate multiple independent components that communicate over an unreliable network? The answer depends on your priorities. Strong consistency gives you correctness at the cost of availability. Eventual consistency gives you availability but requires careful handling of conflicts. Modern systems often use hybrid approaches, choosing the right consistency model for each piece of data. Tools like distributed hashes, consensus algorithms, and CRDTs provide building blocks, but the real art is in designing systems that degrade gracefully under failure conditions.',
};

let speedAnimation = null;

function initSpeedGame() {
  const select = document.getElementById('speed-model-select');
  if (!select) return;

  select.addEventListener('change', () => {
    const model = select.value;
    updateSpeedStats(model);
  });

  // Run initial speed test for first model
  const firstModel = Object.keys(MODEL_SPEEDS)[0];
  updateSpeedStats(firstModel);
}

function updateSpeedStats(model) {
  const localSpeed = MODEL_SPEEDS[model];
  const cloudSpeed = CLOUD_SPEEDS[model];

  document.getElementById('speed-local-val').innerHTML = `${localSpeed} <span class="unit">tok/s</span>`;
  document.getElementById('speed-cloud-val').innerHTML = `${cloudSpeed} <span class="unit">tok/s</span>`;

  const ratio = Math.round((localSpeed / cloudSpeed) * 100);
  document.getElementById('speed-ratio-val').innerHTML = `${ratio}% <span class="unit">faster</span>`;

  runSpeedDemo(model, localSpeed, cloudSpeed);
}

function runSpeedDemo(model, localSpeed, cloudSpeed) {
  // Cancel previous animation
  if (speedAnimation) {
    cancelAnimationFrame(speedAnimation);
    speedAnimation = null;
  }

  const textEl = document.getElementById('speed-text-output');
  const counterEl = document.getElementById('speed-counter');
  const barFill = document.getElementById('speed-bar-local');
  const barCloud = document.getElementById('speed-bar-cloud');

  const sample = SAMPLE_RESPONSES[model];
  const tokens = sample.split(' ');
  const totalTokens = tokens.length;

  // Reset
  textEl.innerHTML = '';
  counterEl.textContent = '0 tok/s';
  barFill.style.width = '0%';
  barCloud.style.width = '0%';

  // Create token spans
  tokens.forEach((token, i) => {
    const span = document.createElement('span');
    span.className = 'token';
    span.textContent = token + ' ';
    textEl.appendChild(span);
  });

  const tokenSpans = textEl.querySelectorAll('.token');
  let currentToken = 0;
  let startTime = null;
  const intervalMs = 1000 / localSpeed;

  function animate(timestamp) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const nextTime = currentToken * intervalMs;

    if (elapsed >= nextTime && currentToken < totalTokens) {
      tokenSpans[currentToken].classList.add('visible');
      currentToken++;

      const currentSpeed = Math.round((currentToken / (elapsed / 1000)) || 0);
      counterEl.textContent = `${currentSpeed} tok/s`;

      // Update bars
      const localPct = Math.min((currentToken / totalTokens) * 100, 100);
      const cloudPct = Math.min(localPct * (cloudSpeed / localSpeed), 100);
      barFill.style.width = localPct + '%';
      barCloud.style.width = cloudPct + '%';
    }

    if (currentToken < totalTokens) {
      speedAnimation = requestAnimationFrame(animate);
    } else {
      counterEl.textContent = `${localSpeed} tok/s`;
      barFill.style.width = '100%';
      barCloud.style.width = Math.round((cloudSpeed / localSpeed) * 100) + '%';
      speedAnimation = null;
    }
  }

  speedAnimation = requestAnimationFrame(animate);
}
