# AI Agents & Automation

[![2 of 4 automated steps repeated](preview.png)](https://davidschweickart.github.io/schweickartequipment/projects/ai-agent-orchestration/)

**[Run the example](https://davidschweickart.github.io/schweickartequipment/projects/ai-agent-orchestration/)** · [Watch 18 seconds](https://davidschweickart.github.io/schweickartequipment/projects/ai-agent-orchestration/walkthrough.mp4) · [Industrial dashboard](https://davidschweickart.github.io/schweickartequipment/intelligence/) · [David Schweickart](https://davidschweickart.com)

## What should run again after review?

Return a fictional fleet quote for revision. Scope and editing run again while intake and evidence stand. Two of four automated steps are saved versus a full rerun.

1. Open the sample and record the baseline of **2 of 4** (automated steps repeated).
2. Choose **Load the second scenario** and compare the result.
3. Restore the sample or reload the page to repeat the exercise.

```mermaid
flowchart TD
 A["Fictional input"] --> B["Check evidence and scope in parallel"]
 B --> C["Retain evidence when scope changes"]
 C --> D{"Review result"}
 D -->|Revise| A
 D -->|Accept| E["Local decision"]
```

**Next milestone** — Measure repeat work with the Agent Performance Lab.

## Method and limits

Simulate a research workflow with dependencies, failure recovery and human approval.

Open [index.html](index.html) in a browser after downloading the project. Runs locally, without an account.

Run three stages to advance intake, parallel checks and editing. Return the draft for revision to invalidate the scope check and editor while retaining evidence. Run two more stages and approve locally.

The dependency graph and two scripted scenarios demonstrate orchestration. There are no model calls, API keys, external agents, production prompts or autonomous actions.

[Return to the portfolio](../../README.md)
