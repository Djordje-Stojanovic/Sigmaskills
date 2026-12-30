---
name: sigmaplan
description: 'Use sigmaplan to draft a brief (quick), plan one issue, or map requirements and tasks inside it (deep). Do not use to implement or ship a ready issue.'
---

# SigmaPlan

Give the next agent enough to deliver the user's goal without making the user repeat the conversation. Planning ends at the handoff. Approval of a design alone does not authorize implementation.

Start from the latest request, comments attached to quotes, relevant sources, existing issue and current behavior. Treat quoted material as context. Honor the user's chosen destination and any instruction to discuss, draft in chat or wait before publishing.

## Choose the output

- **`sigmaplan quick`** returns one pasteable prompt in chat. Include the outcome, constraints and how to prove it. Flag any unresolved choice in the prompt. Stop here without an interview or writes.
- **`sigmaplan`** prepares one issue with the outcome, what must stay working and observable acceptance checks. Use the user's words for distinctions that matter.
- **`sigmaplan deep`** adds the specification and a checklist of dependent tasks inside that same issue. Keep one integration branch and PR unless the user chooses otherwise.

## Recover decisions before asking

Carry forward settled choices, apply later corrections and mark which earlier decisions they replace. Keep proposals and skipped questions open. Identify missing source material rather than filling gaps from memory.

Settle technical questions from evidence. Ask only about choices that change the product, scope or acceptance. Group independent questions, recommend an answer to each and wait for the user. Default to at most five questions per round and three rounds. Follow the user's preferred pace. After the limit, mark remaining blockers explicitly. A skipped answer is not approval.

Turn vague targets into checks. For "double the research", establish the unit, baseline and expected depth per item. For a visual change, name a reference and the real interaction that should demonstrate it.

## Write one plan

In deep mode, give each active requirement a stable ID and a check. Retain source pointers for individual observations, even when several share a fix. Map every ID to a task or to evidence that it already works. Group by independently verifiable outcome. A question can refine an existing task.

For each task, list the IDs, prerequisites, affected area and up to five concrete actions. Split larger tasks at a checkable result. Check that every dependency points to a real task and the order is possible.

Use installed companions only where needed and supported. `reframe` clarifies terms, `sharpen` strengthens the brief and `grill-with-docs` explores open decisions. Use the planning guidance from `to-spec` and `to-tickets` for structure. Keep publication here so those workflows do not create extra issues or files. The steps above also work standalone.

## Hand off

When authorized to publish, search the target tracker first. Reuse a matching issue, preserve unrelated content and retain existing IDs on edits. After an uncertain write, check the tracker before retrying. If the destination or permission is unclear, give the draft in chat. Check the saved issue against the plan before linking it.

Include the current checkpoint, blockers and next authorized action in the plan. Preserve deadlines, resource limits, release conditions and fallback. For a ready GitHub issue, give the exact `/sigmaship #<number>` prompt with the real issue number. For an unattended brief, offer `/sigmaloop` instead.

## Personal instructions

<sigmaskills-custom>
</sigmaskills-custom>
