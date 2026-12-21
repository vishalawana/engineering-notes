# Chapter page guidelines

Use these rules for every new notebook under `notes/<subject>/<chapter-name>.html`.

## Page contract

- Keep the page self-contained until shared assets exist. The current site does not have `assets/site.css` or `assets/site.js`, so inline the page CSS and JavaScript for now.
- Use a lowercase, hyphenated filename with no spaces.
- Use the existing visual language: sticky `← Engineering Notes` link to `../../index.html`, section navigation, light/dark theme, collapsible sections, and copy buttons.
- Keep this structure in order: Hero, Idea, Try it, Deep dive, Interview angle, At work, Flashcards, Quiz, Summary, short footer.

## Public-site privacy

- Never mention employers, products, internal tools, colleagues, clients, or private project details.
- Keep At work examples generic: `a job-config service`, `an event publisher`, or `an order service`.
- Use the footer/source line: `Based on lecture notes, Chapter N`.
- Avoid words such as `supplied notes`, `generated`, or `adaptation` in the public page.

## Code and correctness

- Do not create custom classes whose names clash with JDK classes. Prefer names such as `Point`, `Box`, `Student`, and `Address`.
- Every code snippet should compile and include a runnable `main()` when output is shown.
- A quiz question asking what is printed or what happens must include its code in a `<pre><code>` block.
- Include important edge cases and a wrong-versus-right comparison when a common mistake exists.
- Treat JVM object layout, defaults, APIs, and byte counts as version- or implementation-dependent. Verify current facts and state the caveat next to the claim.
- For object-size calculators, every affected value must update when an option changes, including reference fields, headers, padding, and totals.
- For object and reference chapters, cover `==` versus `equals()`, `final` references, `clone()` limitations, shallowly immutable records, collection copies versus views, swap and array arguments, and defensive copies when relevant.
- Prefer copy constructors or named factories over ambiguous cloning; explain why immutable values such as `String` can be safely shared.
- When discussing HotSpot headers, distinguish classic and compact layouts and name the relevant JEP/version rather than presenting one byte count as universal.

## Interaction and accessibility

- Store flashcards and quiz questions in data arrays.
- Render question text and options with `textContent`; render quiz code in a separate `<pre><code>` element.
- Shuffle quiz options, explain every answer, show a final score, and provide a Retry button that rebuilds and reshuffles the quiz.
- Use `aria-live="polite"` for flashcards, quiz explanations, and score output. Set `aria-hidden` on the hidden flashcard face.
- Persist the theme choice in `localStorage`; show the current theme on the toggle and use `aria-pressed`.
- Give each collapse toggle `aria-expanded` and `aria-controls`. A nav click to a collapsed section must expand it before scrolling.
- Use highlight.js from jsDelivr or cdnjs for syntax highlighting.
- Add an inline data-URI favicon, `theme-color`, `og:title`, and `og:description` in `<head>`.

## Final self-check

- [ ] No private or employer-specific names
- [ ] No custom JDK-name clashes
- [ ] Quiz code is visible for every code-trace question
- [ ] Every calculator option updates every affected value
- [ ] Version caveats are present and verified
- [ ] Retry works and reshuffles
- [ ] Theme persists and exposes its state accessibly
- [ ] Collapsed sections persist and nav auto-expands them
