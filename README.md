# TeamWeave
**Cosmo Hacks 2026, College+ division (solo project).** A local-first project for student groups that struggle with unequal workload.

The app suggests a largest-first allocation, choosing qualified teammates whose proportional load after the task is lowest. It enforces declared capacity and required skills and lists infeasible tasks. It does not claim optimality, objectively measure fairness, or assign work without human review. Teammates can agree on a revised plan and export it as JSON.

## Run
`python -m http.server 8000` then open http://localhost:8000. No dependencies, paid accounts, or external data required. Tests: `node --test allocate.test.mjs`.

## AI disclosure
The concept, code, documentation, and tests were drafted with ChatGPT/Codex within the Cosmo Hacks official build window on December 27, 2026. The allocation algorithm is deterministic, not a generative AI model. The participant must review the code, understand its decisions, and explain AI use truthfully before entering.

## Limits
It stores data in the browser; no account, network collaboration, or cloud backup. Group names can be pseudonyms. The work estimates are entered by the user, and the greedy algorithm may leave a task unassigned when alternative assignments could fit.
