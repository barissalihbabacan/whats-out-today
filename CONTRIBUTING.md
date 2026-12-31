# Contributing

Thank you for helping with the paper. Issues, pull requests and discussions are in English, so that everyone can follow them. Mistakes in the language are no problem.

## Where to go

- **A source you miss, or a feed that is broken:** open an issue with the "Source" form.
- **Something that does not work:** open an issue with the "Bug" form.
- **A clear, small idea:** open an issue with the "Feature" form.
- **A question, or an idea to talk about first:** start a [discussion](https://github.com/barissalihbabacan/whats-out-today/discussions).
- **A security problem:** do not open an issue; see [SECURITY.md](SECURITY.md).

For a larger change, open an issue or a discussion before you write the code, so that no work is lost.

## Make a change

1. Fork the repository and create a branch.
2. Run `npm install`, then `npm run dev`. You need Node.js 22.18 or later.
3. Follow the [code rules](README.md#code-rules). The most important ones: TypeScript only, no `any`, one definition per file, design values from enums, no `max-width`.
4. Add or change a test when you change how feeds are read or how the page is laid out.
5. Run `npm run check`. It has to pass without a warning; the same check runs on the pull request.
6. Open the pull request and fill in its template. Add a picture when something looks different.

Pull requests are merged as a single commit. Its message is the title of the pull request, so write it like the others: `feat: …`, `fix: …`, `docs: …` or `chore: …`.

## Add a source

[Add a source](README.md#add-a-source) explains the fields. A source fits when it

- has a public RSS or Atom feed that works without a key or an account,
- publishes in English and regularly,
- allows its headlines and summaries to be shown with a link. Put the address of its terms in the pull request.

## Translations

The READMEs in other languages follow the English one, with the same headings in the same order. When you change `README.md`, change the others too, or say in the pull request which ones are missing.

## License

By contributing, you agree that your work is published under the [MIT License](LICENSE).
