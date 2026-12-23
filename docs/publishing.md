# Publishing checklist

1. Confirm `syahmiAbdulHalim/govstyle-my` is the intended GitHub repository and that the name is available.
2. Confirm the repository name is available and does not imply official status. `govstyle-my` is the working name.
3. Run `npm run check`.
4. Open both examples in a browser and check desktop, mobile, keyboard focus, and print preview.
5. Create the GitHub repository as public only when the README disclaimer, licence, and examples are ready.
6. Push the `main` branch.
7. Validate the Claude Code plugin and marketplace:

   ```bash
   claude plugin validate .
   ```

8. Test installation from a clean project:

   ```bash
   npx skills add syahmiAbdulHalim/govstyle-my
   ```

9. Test one build prompt, one audit prompt, and one redesign prompt from `eval/prompts.md`.
10. Tag the first public release only after the install test passes.
