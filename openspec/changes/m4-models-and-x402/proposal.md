# Change: M4 models, prompts and x402

## Why
- The models are the trader. Triage and Judge use the Jev decision model; Investigate, Plan and Learn use the LLM (docs/MODELS.md).

## What Changes
- `merc-models`: rig-core OpenAI-compatible client on Cloudflare AI Gateway, Jev client, embeddings, x402-reqwest payments, prompt and skill loader with hashes and SIGHUP reload.
- Wire real model steps into the tick graph; calibrate; budget modes; payments rows.
- Injection tests.

## Impact
- Affected specs: model-steps
- Affected code: `agent/crates/merc-models`, `agent/crates/merc-graph`, `agent/crates/merc`, `prompts/`


---

📡 daily picks: [https://194-242-56-10.sslip.io/m/gh](https://194-242-56-10.sslip.io/m/gh)
