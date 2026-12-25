# Script Sieve
[Try the live demo](https://violagrac.github.io/script-sieve/)

A browser workbench for Hindi and Telugu transcript validation. The first exercise separates punctuation edits from changes to what a speaker said.

1. Remove the question mark from the Telugu example. The words still match.
2. Change 10 to 11. The sequence check now asks for review.
3. In batch review, inspect the Hindi examples or fetch ten public titles from the Wikipedia API. Export the original rows and flags as JSON.

## Review decisions
- Keep “कल meeting है।” if the speaker code-switched. A script flag is a prompt for human review.
- Check apparent duplicates before removing them. Two speakers can repeat the same phrase.
- Check amounts and times by hand. Matching Unicode word sequences cannot establish that punctuation preserves meaning. Converting spoken numbers to digits needs separate review.

Text stays local. The optional request sends a language selection to Wikipedia. Imported titles are practice material and may vary.

Open index.html locally. Run tests with `node test.js` (Node 22). No dependencies.
