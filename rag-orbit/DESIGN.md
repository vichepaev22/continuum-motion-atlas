# RAG ORBIT — production brief
## Design goal
Teach RAG through the consequences of engineering actions, not a questionnaire. Independent game path `rag-orbit/`; old `rag-lab/` is unchanged.
## UPR 2.0 applied to production (not the game topic)
Three candidate prototypes: RPG journey (familiar but risks repetitive quiz encounters), detective (strong evidence reasoning, narrow retrieval and resource mechanics), orbital station (unifies spatial similarity, resource limits, evidence, safety, and a final pipeline). Chosen station as a design hypothesis, not a measured user preference.
Hypotheses: explicit goal + worked example + visible result reduces first-task confusion; different physical metaphors increase transfer; limited energy with a nonblocking reserve promotes safe experimentation; reduced-motion option and compact layout support mobile. Validate via novice first action, success rate, hints, time per mission, and a delayed transfer test. No human user test has been performed.
## Professional toolchain
Game-Anything handbook (design, narrative, animation, interface, accessibility, playtesting, release): https://github.com/HKUDS/Game-Anything
GPT Image: original orbital station concept, embedded compressed thumbnail.
CSS/SVG: live radar, data-flow path, core pulse, telemetry and feedback. Web Audio: optional generated tones. HTML/JS: self-contained game. LocalStorage: progress; JSON session events: local analytics. Playwright: intended independent desktop/mobile tests. No real LLM, embedding service, telemetry backend, or Game-Anything runtime API is used.
## Acceptance
8 missions with success/failure conditions, two hints per task, three difficulties, final state, repeat without extra XP, local analytics and keyboard-operable native controls. Logical simulation verified 8/8 and 800 XP; real browser and human educational evaluation are separate gates. Original art is embedded at 160x90 due to transfer constraints. Agent-environment and ga verify compliance not claimed.
