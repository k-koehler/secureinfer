# secureinfer.ca description

## what is it? (high level)

- order a LLM inference box for ~$3k CAD
  - 2x5060 TI
  - am5 cpu
  - 16gb ddr5 RAM
  - nvme storage
- we will setup the software for you, including
  - gpu overclocking
  - openai compatible api 
  - backend inference server
  - model swapping
  - model vetting and verification
    - i.e. as new models come out, they are automatically available to you
  - chat interface (open webui)
  - integrate web search (searxng)
  - integrate agentic tool use in chat interface (open webui)
  - custom domain integration (via cloudflare tunnels)
- which models does secureinfer llm box ship with?
  - qwen 3.6 27b nvfp4
  - qwen 3.6 35ba3b nvfp4
  - gemma 4 31b nvfp4
  - gemma 4 31b heretic (uncensored) nvfp4 
- we will ship to anywhere in Canada

# why would you buy it?

- privacy, nobody sees your chats but you
- no limits, use as many tokens as you want
- uncensored, companies don't decide what is morally acceptable or not for you
- fast, runs nvfp4 models at 100+ tokens/s
- flexible, finetune and customize models to behave the way you want

# what does setup like?

- turn it on
- connect it to the internet
- access chat interface at chat.local (openwebui)
- access api at api.local (openai compatible)
- if you want to access on the broader internet (custom domain via cloudflare tunnels)
  - access chat interface at chat.mydomain.com
  - access api at api.mydomain.com 