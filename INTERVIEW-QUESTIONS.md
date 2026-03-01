# Common Senior Engineer Interview Questions

Quick reference guide for common questions you might face.

## Technical Leadership

**"Tell me about a time you made a technical decision that had significant impact"**
→ Use: SNOMED enhancement story (40% → 95% coverage)

**"How do you approach debugging complex issues?"**
→ Use: Analytics duplicate events or multi-system data pipeline debugging
- Custom debug panels (show your UI approach)
- Systematic layer-by-layer verification
- Don't assume - check actual data structures

**"Describe a system you've designed or significantly improved"**
→ Use: AME patient education flow
- Draw the Sitecore → ETL → Firestore → Frontend diagram
- Explain the vocabulary service integration
- Talk about functional programming architecture choices

## Code Quality & Architecture

**"Why do you use functional programming patterns?"**
- Predictable data transformations (pure functions)
- Easier testing and debugging
- Explicit error handling with algebraic data types
- Better composition of complex logic

**"How do you handle legacy code?"**
→ Use: Angular/jQuery + Astro hybrid approach
- Can't rewrite everything at once
- Maintain backward compatibility
- Gradually introduce modern patterns
- Integration challenges but necessary pragmatism

**"What's your approach to code review?"**
- Look for functional patterns and immutability
- Check for explicit error handling
- Verify testing coverage
- Consider maintainability for team

## Problem Solving

**"Tell me about a time you had to learn something new quickly"**
→ Options:
- SNOMED relationship types (broader, narrower, related)
- ETL migration strategies
- Vector search with Vertex AI

**"How do you prioritize technical debt vs new features?"**
- Balance user impact with long-term maintainability
- Example: Cleaning up "enhancedSNOMCHOqueries" while adding secondary subjects
- Technical debt that blocks features gets priority

## Collaboration & Communication

**"How do you explain technical concepts to non-technical stakeholders?"**
- Focus on impact: "40% to 95% coverage" vs explaining SNOMED internals
- Use analogies: relationships between medical concepts like a family tree
- Show, don't just tell: debug panels, visual demonstrations

**"Describe a time you had to convince someone of your approach"**
→ Consider: Functional programming adoption, architecture decisions, etc.

**"How do you handle disagreements about technical direction?"**
- Present data and tradeoffs
- Consider team expertise and learning curve
- Be willing to compromise
- Document decisions for future reference

## Senior-Level Responsibilities

**"How would you mentor a junior developer?"**
- Pair programming for complex problems
- Code review with teaching moments
- Encourage systematic debugging approach
- Share resources (like functional programming patterns)

**"What would you do in your first 90 days as a senior engineer?"**
1. Understand current pain points from team
2. Review existing architecture and technical debt
3. Identify quick wins (like the SNOMED enhancement was)
4. Build relationships across teams
5. Document tribal knowledge

**"How do you ensure code quality across a team?"**
- Establish clear patterns (like functional programming standards)
- Comprehensive code review
- Good test coverage
- Documentation for complex systems
- Regular knowledge sharing

## System Design Questions

**"Design a search system for medical content"**
→ You literally built this! Talk about:
- Vocabulary services for medical terms
- Semantic relationships (SNOMED)
- Caching strategies
- Vector search for similarity
- Relevance ranking

**"How would you improve performance of X?"**
- Identify bottlenecks (query analysis, profiling)
- Consider caching at appropriate layers
- Batch operations where possible
- Lazy loading for large datasets
- Database indexing

## Red Flags to Avoid

❌ "I don't know" without explaining your thought process
✅ "I haven't worked with that specifically, but here's how I'd approach it..."

❌ Blaming others for problems
✅ "We had a challenge with... here's how we solved it as a team"

❌ Over-technical jargon without context
✅ Explain technical concepts clearly with impact

❌ "I did everything myself"
✅ Acknowledge team contributions, show collaboration

## Your Advantages

- Real production experience with complex systems
- Measurable impact (95% coverage improvement!)
- Advanced programming patterns (functional, algebraic types)
- Cross-system debugging skills
- Medical domain knowledge

## Before Each Interview

1. Review your STAR stories
2. Draw the AME architecture from memory
3. Practice explaining one technical decision out loud
4. Prepare 2-3 questions to ask them
5. Get a good night's sleep!

You've got this! 🎯
