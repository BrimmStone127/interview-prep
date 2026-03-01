# AME System Architecture - Interview Talking Points

## High-Level Overview

AskMayoExpert is a medical content management system serving clinical topics and patient education to healthcare professionals.

**Key Components:**
- Sitecore CMS (content authoring)
- ETL pipelines (data migration)
- Firestore (document storage)
- Vertex AI (vector search)
- SNOMED/CHV vocabulary services
- Legacy Angular/jQuery + Modern Astro frontend

## Patient Education Flow

```
[Sitecore CMS] 
    ↓ ETL Pipeline
[Firestore Documents]
    ↓ Query Service
[SNOMED Vocabulary Service] → [Enhanced Relationship Queries]
    ↓
[Astro Frontend Components]
    ↓
[Clinician sees relevant patient education materials]
```

## Technical Decisions & Tradeoffs

### Functional Programming Patterns
**Decision:** Use Ramda.js, Free monads, algebraic data types
**Why:** Predictable data transformations, easier testing, explicit error handling
**Tradeoff:** Steeper learning curve for new developers

### Hybrid Architecture
**Decision:** Keep legacy Angular/jQuery while building new features in Astro
**Why:** Can't rewrite everything at once, need to ship features
**Tradeoff:** Integration complexity, maintaining two systems

### SNOMED Relationship Queries
**Decision:** Explore broader/narrower/related concepts, not just exact matches
**Why:** Medical semantics require understanding relationships between concepts
**Tradeoff:** More API calls, need caching strategy

## Scaling Considerations

**Current constraints:**
- Firestore query limits
- Vocabulary service API rate limits
- ETL pipeline processing time

**How we handle it:**
- Batch operations in ETL
- Client-side caching
- Efficient query design (avoid N+1 problems)

## Data Pipeline Deep Dive

### Migration Strategy
1. Pre-migration verification (check documents exist)
2. Batched updates (avoid overwhelming Firestore)
3. Environment-specific targeting (dev vs prod)
4. Rollback considerations

### Debug Approach
- Custom debug panels (can't easily access server logs)
- Systematic verification of each layer
- Check actual document structures, not assumptions

## Questions This Answers

- How do you design data pipelines?
- Explain a system you've built
- How do you handle legacy code?
- What architectural decisions have you made?
- How do you debug complex multi-system issues?

## Practice: Whiteboard This

Try drawing the patient education flow on paper. Explain:
1. How data gets from Sitecore to the user
2. Where SNOMED queries happen
3. What happens when a clinician searches for a topic
4. Where caching could improve performance
