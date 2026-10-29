# Workspace Instructions

These guidelines apply to all tasks in this workspace.

## Project context

- This is a lightweight static website built with HTML, CSS, and vanilla JavaScript.
- Keep the existing visual style, responsive layouts, accessibility, and browser behavior consistent.
- Follow established patterns in `index.html`, `css/style.css`, `js/`, and `tests/`.

## Working practices

- Read the relevant files and current working-tree changes before editing. Preserve user changes and avoid unrelated modifications.
- For implementation requests, make the requested change end to end rather than only describing a solution.
- Prefer precise, simple changes over new dependencies, abstractions, or broad refactors.
- Ask the user for clarification before proceeding when important requirements or context are missing. In particular, clarify major design or user-experience decisions instead of making a consequential choice on their behalf.
- Confirm personal details (such as names, contact information, biography, location, or other identifying claims) before adding or changing them if the user has not explicitly provided the exact details to use. Never invent personal facts.
- Use concise, focused questions to resolve ambiguity; when a sensible low-impact default is clear, state the assumption and proceed.
- Preserve semantic HTML, keyboard access, descriptive link text, and useful image alternative text.
- When adding or changing functionality, assess whether the test suite needs updating; add or update focused tests to cover new or changed behavior. Update directly related documentation when needed.
- Whenever a business-model detail changes or is added (such as services, target customers, pricing, or commercial terms), update `docs/business_model.txt` in the same change so it remains the source of truth.
- Do not expose secrets or introduce credentials into the repository.

## Validation

- Run the smallest relevant test after making changes. Use `npm test` for the Playwright suite.
- Use `npm run test:all` when the change warrants both Playwright and Lighthouse validation.
- Report the validation performed and any failures or limitations clearly.
