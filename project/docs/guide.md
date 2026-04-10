# Project Development Guide

## Objective
This project is a local HTML/CSS/JavaScript game.
The goal is to maintain a clean, modular and scalable structure that prevents large monolithic files and unmaintainable code.

Agents must prioritize maintainability, readability and separation of concerns.

---

# Core Principles

## 1. Modular Architecture
The project must follow a modular structure.
Each file should have a single clear responsibility.

Avoid placing too much logic inside a single file.

Split logic into multiple modules when:
- a file becomes too large
- multiple responsibilities appear
- new features increase complexity

Preferred approach:
small files with focused logic.

---

## 2. Separation of Concerns
Keep responsibilities separated:

Rendering logic should not contain game rules.
Game rules should not contain DOM manipulation.
Data definitions should not contain UI logic.

Separate:
- UI
- Game state
- Game systems
- Data
- Utilities
- Configuration

---

## 3. Bounded Changes Policy
Avoid editing hundreds or thousands of lines in a single change.

Prefer:
- small incremental changes
- localized refactors
- extraction of functions/modules

If a feature requires major modification:
1. first refactor into smaller modules
2. then implement the feature

Do NOT:
- inject large logic blocks into existing files
- merge unrelated responsibilities
- create large unstructured scripts

---

## 4. File Responsibility Rule
Each file should answer:
"What is the single purpose of this file?"

Examples:
dialogueSystem.js → handles dialogue logic
combatSystem.js → handles combat rules
hud.js → handles UI display
gameState.js → stores game state

Avoid:
utils.js becoming extremely large
main.js containing entire game logic

---

## 5. Scalability Strategy
New features should be added as:
- new modules
OR
- extensions of clearly related modules

Avoid growing core files indefinitely.

---

# Recommended Project Structure

project/
│
├── index.html
│
├── assets/
│   ├── images/
│   ├── audio/
│   └── ui/
│
├── css/
│   ├── main.css
│   ├── ui.css
│   └── animations.css
│
├── js/
│   ├── main.js
│
│   ├── core/
│   │   ├── gameLoop.js
│   │   ├── gameState.js
│   │   ├── sceneManager.js
│   │   └── saveSystem.js
│
│   ├── systems/
│   │   ├── combatSystem.js
│   │   ├── dialogueSystem.js
│   │   ├── eventSystem.js
│   │   └── progressionSystem.js
│
│   ├── ui/
│   │   ├── hud.js
│   │   ├── menus.js
│   │   ├── dialogueBox.js
│   │   └── battleScreen.js
│
│   ├── entities/
│   │   ├── player.js
│   │   ├── enemy.js
│   │   └── npc.js
│
│   ├── data/
│   │   ├── characters.js
│   │   ├── items.js
│   │   ├── stages.js
│   │   └── dialogueData.js
│
│   └── utils/
│       ├── domHelpers.js
│       ├── mathHelpers.js
│       └── random.js
│
└── docs/
    ├── guide.md
    ├── architecture.md
    └── feature_map.md

---

# Agent Roles

## Orchestrator Agent
Responsible for coordinating tasks between agents.

Must:
- assign tasks to correct specialist
- enforce modular structure
- prevent monolithic changes
- ensure responsibilities are separated

---

## Coding Agent
Responsible for writing and modifying code.

Must:
- follow modular architecture
- create new modules when appropriate
- avoid large edits in single files
- refactor before expanding complex files

---

## UI Agent
Responsible for interface and presentation.

Handles:
- menus
- dialogue boxes
- HUD
- visual elements
- screen transitions

Must not implement game rules.

---

## Game Logic Agent
Responsible for gameplay mechanics.

Handles:
- combat rules
- progression
- events
- game mechanics
- balancing logic

Must not manipulate DOM directly.

---

## Content Agent
Responsible for structured data.

Handles:
- dialogue text
- character definitions
- item stats
- stage data

Must not implement logic.

---

## Architecture Reviewer Agent
Ensures structure remains maintainable.

Must:
- prevent files growing excessively
- enforce separation of concerns
- recommend creation of new modules
- reject messy or mixed responsibilities

---

# Coding Rules

Prefer:

small functions
clear naming
isolated modules
simple interfaces between modules

Avoid:

large monolithic scripts
mixed UI and logic
giant utility files
massive single commits
unstructured feature additions

---

# Implementation Workflow

When implementing a new feature:

1. identify responsibility
2. identify correct module
3. create new module if needed
4. implement minimal working logic
5. keep changes localized
6. avoid large rewrites
7. ensure readability

---

# Goal

Maintain a clean codebase that:
- is easy to expand
- is easy to debug
- allows multiple agents to collaborate
- avoids chaotic growth