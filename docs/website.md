# secureinfer.ca website

## general 

- should not look like a webflow or other generic website builder
- should use resources/inspiration/xxx.png as a guide, not copy them exactly

## envisioned structure high level

from top to bottom

- hero section
- sleek product description and price and buy
- why use local LLMs?
- aren't local LLMs too stupid to use?
  - compare game
  - benchmarks
- how will this perform?
  - speed game

## compare game

we will generate a bunch of prompts, for example "summarize this email thread for me". we will prompt various "SOTA" models (Opus 4.7, ChatGPT 5.5) and our various local models (qwen 3.6, gemma 4, etc.). once we have this data

### main page index.html

- we should just a single comparison (randomly selected), they can play once, and after playing some sort of link to /compare with a message like "That was pretty hard right? Want to try more examples?"

### /compare

- dedicated page to compare local vs SOTA models. can keep playing as long as they want

## speed game

a select where they select the model and we show what the token/s looks like. i.e. generate dummy tokens at the speed 2x5060 TI would actually run the selected model

