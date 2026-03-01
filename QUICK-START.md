# Quick Start Guide

## First Session (30 minutes)

1. **Fill out your first STAR story:**
   ```bash
   cd /home/claude/projects/interview-prep
   vim behavioral/STAR-template.md
   # Start with the SNOMED coverage enhancement - you know this one!
   ```

2. **Document your technical win:**
   - What was the problem?
   - How did you solve it?
   - What was the impact?

3. **Log it:**
   ```bash
   vim notes/daily-log.md
   # Mark down what you accomplished today
   ```

## Setup

```bash
cd /home/claude/projects/interview-prep
npm install  # Get Ramda for practice problems
```

Then test it:
```bash
npm run practice  # Runs the functional patterns examples
```

## Daily Routine (Pick One)

**Option A: Behavioral Focus (30 min)**
- Write out one STAR story
- Practice saying it out loud
- Time yourself (aim for 2 minutes)

**Option B: Technical Focus (45 min)**
- Do one algorithm problem in `algorithms/`
- Solve it, then refactor to functional style
- Document what you learned

**Option C: System Design (30 min)**
- Draw the AME architecture on paper
- Explain one component out loud
- Write down questions someone might ask

## TMUX Layout Suggestion

```
┌─────────────────┬──────────────┐
│                 │              │
│   Vim           │   Notes /    │
│   (editing)     │   Reference  │
│                 │              │
├─────────────────┴──────────────┤
│   node (run practice code)     │
└────────────────────────────────┘
```

Setup:
```bash
cd /home/claude/projects/interview-prep
tmux
# Split vertical: Ctrl-b %
# Split bottom horizontal: Ctrl-b "
# Switch panes: Ctrl-b <arrow keys>
```

Example session:
```bash
# Top-left: Edit STAR stories
vim behavioral/STAR-template.md

# Top-right: Reference AME architecture
vim system-design/ame-architecture.md

# Bottom: Run practice code or take notes
node algorithms/functional-patterns.js
```

## First Week Goals

- [ ] Write 3 STAR stories
- [ ] Draw AME architecture from memory
- [ ] Do 5 algorithm problems
- [ ] Practice explaining your work out loud

## Remember

You're not starting from zero. You already:
- Build complex systems
- Debug multi-layer issues
- Make architectural decisions
- Use advanced programming patterns

This is about **articulating what you already know**, not learning everything fresh.

## When You Feel Stuck

1. Start with what you know (AME projects)
2. Write it down (even messily)
3. Practice saying it out loud
4. Refine it

Good luck! You've got this. 🚀
