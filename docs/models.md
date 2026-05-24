# model research

## qwen 3.6 27b nvfp4

base model link: https://huggingface.co/Qwen/Qwen3.6-27B
quant: https://huggingface.co/unsloth/Qwen3.6-27B-NVFP4
speed: 63 tok/s from https://www.reddit.com/r/LocalLLaMA/comments/1sysyz2/qwen36_27b_on_dual_rtx_5060_ti_16gb_with_vllm_60/
performance: close to Opus 4.5/Sonnet 4.6, close to gpt 5.2
vision: supported

## qwen 3.6 35a3b nvfp4

base model link: https://huggingface.co/Qwen/Qwen3.6-35B-A3B
quant: https://huggingface.co/unsloth/Qwen3.6-35B-A3B-NVFP4
speed: unsure, i'd guess around 120 tok/s. can't find any info
performance: close to Sonnet 4.5, GPT 5
vision: supported

## gemma 4 31b nvfp4

base model link: https://huggingface.co/google/gemma-4-31B-it
quant: https://huggingface.co/nvidia/Gemma-4-31B-IT-NVFP4
speed: 60 tok/s from https://www.reddit.com/r/LocalLLaMA/comments/1tg3how/5060ti_chads_gemma431bitnvfp4_vllm_mtp/
performance: close to sonnet 4, gpt 5.1
vision: supported

## DavidAU/gemma-4-31B-it-The-DECKARD-HERETIC-UNCENSORED-Thinking

base model link: https://huggingface.co/DavidAU/gemma-4-31B-it-The-DECKARD-HERETIC-UNCENSORED-Thinking
quant: https://huggingface.co/AEON-7/Gemma-4-31B-it-DECKARD-HERETIC-Uncensored-NVFP4
speed: 60 tok/s
performance: close to Sonnet 5, GPT 5.1
vision: supported
notes: uncensored

## raw benchmarks

| Model             |              Type | SWE-bench Verified | SWE-bench Pro | Terminal-Bench 2.0 |   MMLU-Pro | GPQA Diamond |
| ----------------- | ----------------: | -----------------: | ------------: | -----------------: | ---------: | -----------: |
| Claude Opus 4.5   |       Proprietary |                  — |        45.89% |         54.3–63.1% |      89.5% |        87.0% |
| Claude Sonnet 4.6 |       Proprietary |              79.6% |         60.7% |              59.1% |          — |        89.9% |
| Claude Opus 4.6   |       Proprietary |         75.6–80.8% |         53.4% |              65.4% | 89.0–89.1% |        91.3% |
| Claude Opus 4.7   |       Proprietary |              87.6% |         64.3% |              69.4% |          — |        94.2% |
| GPT-5.3-Codex     |       Proprietary |                  — |         56.8% |              77.3% |          — |        92.6% |
| GPT-5.4           |       Proprietary |                  — |         57.7% |              75.1% |      87.5% |        92.8% |
| GPT-5.5           |       Proprietary |                  — |         58.6% |              82.7% |      92.4% |        93.6% |
| Gemini 3 Pro      |       Proprietary |              76.2% |         43.3% |         54.2–56.9% | 89.5–89.8% |        91.9% |
| Gemini 3.1 Pro    |       Proprietary |              80.6% |         54.2% |              68.5% |     ~91.0% |        94.3% |
| Qwen3.6-27B       | Open-weight dense |              77.2% |         53.5% |              59.3% |      86.1% |        87.8% |
| Qwen3.6-35B-A3B   |   Open-weight MoE |              73.4% |         49.5% |              51.5% |      85.2% |        86.0% |
| Gemma 4 31B       | Open-weight dense |              52.0% |         35.7% |              42.9% |      85.2% |        84.3% |
