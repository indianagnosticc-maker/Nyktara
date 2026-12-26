# Nyktara code rules

Read this before changing any code in this repo. These rules exist because
patch-on-patch edits piled up until changing one thing broke ten others.

## The main rule

Fix the original rule where it lives. Never add a new layer on top to
override an old one.

## CSS

- No `!important`. If a rule is losing, find the rule that beats it and
  fix that one.
- No `:root:root` repetition or other specificity tricks.
- One component, one file. Header styles live in the header file, chat
  styles in the chat file. Do not copy a component's styles into another
  file to override them.
- Do not define the same selector twice in one file. Merge into one block.
- Repeated colours and sizes go in CSS variables, not copied values.
- Light, dark and AMOLED must all keep working. Check all three.

## JavaScript

- Readable human code. Normal formatting, sensible names, short comments
  only where the reason is not obvious.
- No giant one-line files.
- Same logic unless the task says otherwise. Do not rewrite working code
  to make it clever.
- Window globals that other scripts call keep their names.
- Syntax-check every changed file.

## Every change

- Change only what the task names. Everything else stays untouched.
- Nothing is deleted without proof it is unused. Unsure means keep it.
- Report what changed: files, rule/function count before and after, and
  every removal with a one-line reason.
- The site must look and behave the same unless the task asked for a
  visual change. Bubble mode, normal mode, animations and timings count.
- Everything stays live and fast: chats, ticks, avatar, reactions, photo.
- Do not claim phone-tested. The owner tests on his phone.

## Cleanup work

- One file per round, phone test after each round.
- Never clean everything at once.
- If a step risks changing the look, stop, keep the old code, report it.
