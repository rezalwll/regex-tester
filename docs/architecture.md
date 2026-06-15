# Architecture

Compilation, matching, captures, replacements, explanation, and safety heuristics are independent modules. The browser controller only coordinates inputs and renders summarized results.

Risk detection is intentionally conservative and documented as a heuristic. Evaluation limits reduce accidental browser stalls; untrusted patterns still belong in an isolated worker or server-side sandbox.
