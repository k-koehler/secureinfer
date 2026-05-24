// Compare game logic - shared between index.html and compare.html

async function loadCompareData() {
  const res = await fetch('data/compare.json');
  return res.json();
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

class CompareGame {
  constructor(containerId, options = {}) {
    this.container = document.getElementById(containerId);
    this.isTeaser = options.isTeaser || false;
    this.scenarios = [];
    this.currentIndex = 0;
    this.score = 0;
    this.answered = false;
    this.results = [];
  }

  async init() {
    const data = await loadCompareData();
    this.scenarios = shuffle(data.scenarios);
    if (this.isTeaser) {
      this.scenarios = this.scenarios.slice(0, 1);
    }
    this.render();
  }

  render() {
    if (this.currentIndex >= this.scenarios.length) {
      this.renderFinal();
      return;
    }

    const scenario = this.scenarios[this.currentIndex];
    const shuffled = shuffle(scenario.responses);
    this.currentShuffle = shuffled;

    this.container.innerHTML = `
      ${!this.isTeaser ? `
      <div class="compare-full-header">
        <div class="compare-score">Score: <strong id="compare-score-display">${this.score}/${this.currentIndex}</strong></div>
      </div>
      <div class="compare-progress" id="compare-progress"></div>
      ` : ''}
      <div class="compare-prompt">${scenario.prompt}</div>
      <div class="compare-grid">
        <div class="compare-card" id="card-0">
          <div class="compare-card-label">Model A</div>
          <div class="compare-card-text">${this.escapeHtml(shuffled[0].text)}</div>
          <span class="reveal-badge">${shuffled[0].type === 'local' ? 'LOCAL' : 'CLOUD'}</span>
        </div>
        <div class="compare-card" id="card-1">
          <div class="compare-card-label">Model B</div>
          <div class="compare-card-text">${this.escapeHtml(shuffled[1].text)}</div>
          <span class="reveal-badge">${shuffled[1].type === 'local' ? 'LOCAL' : 'CLOUD'}</span>
        </div>
      </div>
      <div class="compare-actions">
        <button class="btn-guess" id="guess-a" onclick="window.compareGame.guess(0)">Model A is local</button>
        <button class="btn-guess" id="guess-b" onclick="window.compareGame.guess(1)">Model B is local</button>
        <button class="btn-next" id="btn-next" onclick="window.compareGame.next()">Next</button>
      </div>
      <div class="compare-result" id="compare-result"></div>
    `;

    if (!this.isTeaser) {
      this.renderProgress();
    }
    this.answered = false;
  }

  renderProgress() {
    const prog = document.getElementById('compare-progress');
    if (!prog) return;
    prog.innerHTML = this.scenarios.map((_, i) => {
      let cls = 'compare-dot';
      if (i < this.results.length) {
        cls += this.results[i] ? ' correct' : ' wrong';
      } else if (i === this.currentIndex) {
        cls += ' current';
      }
      return `<div class="${cls}"></div>`;
    }).join('');
  }

  guess(index) {
    if (this.answered) return;
    this.answered = true;

    const chosen = this.currentShuffle[index];
    const correct = chosen.type === 'local';
    const localIndex = this.currentShuffle.findIndex(r => r.type === 'local');

    if (correct) this.score++;
    this.results.push(correct);

    document.getElementById(`card-${index}`).classList.add(correct ? 'revealed-local' : 'revealed-cloud');
    document.getElementById(`card-${localIndex}`).classList.add('revealed-local');
    if (index !== localIndex) {
      document.getElementById(`card-${1 - localIndex}`).classList.add('revealed-cloud');
    }

    document.getElementById('guess-a').disabled = true;
    document.getElementById('guess-b').disabled = true;

    const result = document.getElementById('compare-result');
    const localModel = this.currentShuffle[localIndex].model;
    if (correct) {
      result.className = 'compare-result show correct';
      result.textContent = `Correct! That was ${localModel} running locally.`;
    } else {
      result.className = 'compare-result show';
      result.textContent = `Not quite. The local model was ${localModel}.`;
    }

    if (this.isTeaser) {
      setTimeout(() => {
        result.innerHTML += '<br><div class="compare-link"><a href="compare.html">That was pretty hard, right? Try more examples &rarr;</a></div>';
      }, 500);
    } else {
      document.getElementById('btn-next').classList.add('show');
      const scoreDisplay = document.getElementById('compare-score-display');
      if (scoreDisplay) {
        scoreDisplay.textContent = `${this.score}/${this.currentIndex + 1}`;
      }
      this.renderProgress();
    }
  }

  next() {
    this.currentIndex++;
    this.render();
  }

  renderFinal() {
    const pct = Math.round((this.score / this.scenarios.length) * 100);
    let msg = 'Not bad!';
    if (pct >= 80) msg = 'Impressive eye! These models are really close.';
    else if (pct >= 60) msg = 'Pretty good! Local models are getting hard to tell apart.';
    else if (pct >= 40) msg = 'About random - which proves the point. Local models are competitive!';
    else msg = 'The local models fooled you - that\'s exactly the point!';

    this.container.innerHTML = `
      <div class="compare-final show">
        <h3>${this.score} / ${this.scenarios.length}</h3>
        <p>${msg}</p>
        <p style="margin-top:1rem">
          <a href="index.html" class="btn-p" style="display:inline-block">Back to Home</a>
        </p>
      </div>
    `;
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}
