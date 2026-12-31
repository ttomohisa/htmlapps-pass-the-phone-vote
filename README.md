# Pass-the-Phone Vote

[![GitHub Pages](https://github.com/ttomohisa/htmlapps-pass-the-phone-vote/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/ttomohisa/htmlapps-pass-the-phone-vote/actions/workflows/deploy-pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Single HTML](https://img.shields.io/badge/distribution-single%20HTML-0ea5e9)](https://ttomohisa.github.io/htmlapps-pass-the-phone-vote/)

[日本語版 README](README.ja.md)

A single-HTML voting tool for passing one phone around a group, letting each person vote without seeing anyone else's answer, and revealing only the aggregate result after everyone has voted.


## 🚀 Live demo

### [Open Pass-the-Phone Vote on GitHub Pages](https://ttomohisa.github.io/htmlapps-pass-the-phone-vote/)

GitHub Pages delivers the initial HTML. After it loads, vote setup, voting, temporary session recovery, tallying, and result display are processed locally on your device. Vote data is not sent to a server by the app.

[![Pass-the-Phone Vote results screen](assets/screenshot-en.png)](https://ttomohisa.github.io/htmlapps-pass-the-phone-vote/)

## Features

- **Vote privately on one shared phone** — Each person sees only their own ballot, then hands the phone to the next participant.
- **Keep intermediate results hidden** — Counts remain hidden until everyone has voted and the result is deliberately revealed.
- **Do not keep voter-to-choice history** — A confirmed vote increments only the selected option's aggregate count. The app does not store records such as `person 1 → option A`.
- **Set up common votes quickly** — Start from Yes / No, Either / Or, or a custom vote with 2–10 choices and 2–100 participants. Undo an accidental choice deletion or preset replacement before making another edit.
- **Recover safely after reloads** — `sessionStorage` keeps only aggregate counts and safe progress state. Unconfirmed selections are not written to recovery storage.
- **Pause privately while voting** — Waiting, ballot, answer confirmation, and handoff screens are covered when the page loses focus. Press Resume screen to continue. Reveal and result screens remain visible, while an interrupted reveal hold is cancelled. An unfinished choice stays only in this open page’s memory. Back or reload requires choosing again. Device app-switcher previews and screenshots cannot be guaranteed private.
- **Follow the current screen with the keyboard** — Each new voting screen focuses its heading, so you can read the context before moving to its controls.
- **Protect against accidental input** — Vote confirmation, handoff, reveal, restart, and stop actions include guards or confirmation where needed.
- **Reveal only when intended** — Hold the reveal button to open results, with a confirmation-based alternative for users who cannot perform a hold gesture.
- **Keep aggregate results** — Save a UTF-8 `.txt` file with an editable filename, copy results, use the OS share sheet when supported, or run the same vote again with counts reset.
- **Keep dialogs usable on short screens** — Help, confirmation, and recovery pause background page scrolling until dismissed. Scroll inside Help or the confirmation/recovery body to reach its content and actions. Recovery stays open on Escape or backdrop clicks; choose Continue or Discard.
- **Mobile-first operation** — The UI is designed for small phone screens, long labels, safe areas, large touch targets, and Japanese / English use. The footer and the “Fully local processing” badge are hidden at widths of 820px and below. Version, license details, and build time are available in **How to use & notes → About this app** on all screen sizes.
- **Fully local single HTML** — No runtime CDN, analytics, telemetry, remote fonts, or application API calls are required.

## Quick start

### Use the web demo

Just [open the demo](https://ttomohisa.github.io/htmlapps-pass-the-phone-vote/). No installation or account is required.

### Use the download file

1. Download the generated `dist/index.html` from this repository or a release archive.
2. Open it in a current Chromium-based browser, Firefox, or Safari.
3. The same file can be opened later without an internet connection.

### Build it yourself

1. Download or clone this repository.
2. Double-click `build-standalone.bat` on Windows.
3. Use the generated `dist/index.html` as the readable single-file build.
4. `dist/index.self-extract.html` is also generated as a gzip self-extracting variant.

No runtime third-party library is required by the app itself.

## Usage

1. Optionally choose **Yes / No** or **Either / Or** from Quick setup.
2. Enter a question, 2–10 choices, and an integer participant count from 2–100. Invalid manual counts are rejected rather than silently corrected.
3. Press **Start voting** and review the setup before beginning.
4. Hand the phone to the first participant. They press **Vote now**, choose one option, and confirm it.
5. After confirmation, the answer disappears. Pass the phone to the next person, who sees their number and taps **Vote now** to open their own ballot in one step.
6. Repeat until everyone has voted.
7. Hold **Hold to reveal** to display the result. If holding is difficult, use the alternative reveal action and confirm it.
8. Copy or share the aggregate result. To download a `.txt` file, expand **Save text**, edit the filename, and press **Save result**. **Vote again** reuses the setup; **Change setup** returns to the editable question and choices.

### Vote setup

- **Yes / No** fills in both choices in the current app language. They follow language changes during setup until you edit either choice or start voting.
- **Either / Or** starts with two editable choices and remains a two-choice preset until a third choice is added.
- **Custom** starts from blank custom choices.
- **Paste a list** opens an optional, initially collapsed text area. Type or paste one choice per line, then choose **Replace choices**. Blank lines are ignored and surrounding whitespace is trimmed; 2–10 unique choices of up to 80 characters each are required. Invalid entries leave every current choice unchanged.
- Applying a list selects **Custom**, preserves the question and participant count, and offers **Undo**. The unapplied draft is never saved; it is cleared after applying or leaving setup. This does not read the clipboard automatically or import files.
- Duplicate or blank choices are rejected before voting starts.
- Deleting a choice or replacing choices offers **Undo**. It is available only until a newer setup edit or vote start, so it cannot replace newer work.
- Removing a choice moves keyboard focus to the next remaining choice, or the previous choice when removing the last row.
- Question and choice fields expand vertically to show long text (up to 200 and 80 characters, respectively), including when the screen size changes. Pasted line breaks are converted to spaces; use **Paste a list** to enter multiple choices at once. Enter advances through fields; confirming Japanese or other IME composition leaves focus and choice count unchanged.

### Result actions

Results contain the question, each choice's vote count and whole-number percentage, and the total number of votes. Percentages are adjusted deterministically so the displayed whole numbers total 100%.

Expand **Save text** and edit the filename beside **Save result** to download the same plain text as **Copy**, including Japanese and other Unicode text. The default is `vote-results` in English or `投票結果` in Japanese; `.txt` is shown separately and added at download. Unsafe filename characters are removed. Saving becomes available only after the result is revealed. The download stays under your control and is not uploaded by the app.

A reveal hold must remain uninterrupted for 1.2 seconds. Releasing, switching focus/window/tab, opening a dialog, or navigating cancels it.

On supported devices, **Share** passes the same aggregate text to the operating system's share sheet. The app does not automatically send the result to any remote service.

## Session recovery

After voting starts, `sessionStorage` can retain:

- Question text
- Choice labels
- Aggregate count for each choice
- Participant count
- Completed-vote count
- A safe progress phase

An unconfirmed selection is never stored. If a reload happens while someone is selecting or reviewing an answer, that participant returns to the neutral ready screen and votes again.

Stored recovery data is validated before use. Invalid or inconsistent state is rejected rather than shown as a result.

If the browser cannot save recovery data, already-confirmed votes remain counted in the open page. A persistent warning explains that reloading or closing may lose them. The app attempts to remove any older snapshot; if removal also fails, an older snapshot may still be offered after reload. The warning clears only after a current snapshot saves successfully. Keep the page open and save the aggregate result after reveal. Recovery is best-effort, not a durable backup.

## Publish with GitHub Pages

The repository includes a workflow for building and deploying the standalone app to GitHub Pages.

1. Push the repository to GitHub as `htmlapps-pass-the-phone-vote`.
2. Open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Push to `main`, or manually run the Pages workflow from the Actions tab.
4. After a successful deployment, the app is available at `https://ttomohisa.github.io/htmlapps-pass-the-phone-vote/`.

The repository checks verify the standalone output, required assets, version markers, CSP expectations, and other template contracts before release.

## Automatic GitHub Releases

Merging a PR that changes `app.config.json` to a new stable version on `main` triggers `.github/workflows/release-on-main.yml`. After the repository checks pass, the workflow creates the `v<version>` tag and a GitHub Release with readable HTML, self-extracting HTML, a ZIP distribution, and SHA-256 checksums. Already published versions are skipped, so pushes without a version bump do not create duplicate releases. If a release fails, use **Actions → Create GitHub Release → Run workflow** on `main` to retry. GitHub Pages deployment is separate.

## Development and build layout

```text
.
├─ src/index.template.html        # Application source template
├─ app.config.json                # App metadata and version
├─ assets/favicon.svg             # App icon / favicon source
├─ assets/screenshot.png          # Japanese screenshot
├─ assets/screenshot-en.png       # English screenshot
├─ build-standalone.bat           # Windows build entry point
├─ build-standalone.ps1           # Standalone HTML builder
├─ scripts/                       # Repository / standalone verification
└─ dist/
   ├─ index.html                  # Readable single-HTML build
   └─ index.self-extract.html     # Gzip self-extracting build
```

Build on Windows:

```powershell
.\build-standalone.bat
```

Repository checks require Node.js 22 or newer as well as PowerShell. They run behavior tests against source and both generated variants, plus the root download. After a source change, build and copy `dist/index.html` to `pass-the-phone-vote.html` before the final check; CI rejects an outdated root download (only build-time metadata and line endings may differ).

Repository checks:

```powershell
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File .\scripts\check-powershell-syntax.ps1
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File .\scripts\check-repository.ps1
```

## Privacy and runtime network protection

The app is designed for fully local processing after the HTML has loaded.

- The generated HTML uses a Content Security Policy containing `connect-src 'none'`.
- There are no runtime CDN libraries, analytics, telemetry, remote fonts, or application API requests.
- Individual voter-to-choice mappings are not stored.
- Confirmed votes are retained only as aggregate counts.
- Recovery data stays in the current browser session through `sessionStorage`.

The GitHub Pages version requires the initial HTML request. To use the app without a network connection, open the generated `dist/index.html` locally.

## Limitations

- The app does not verify participant identity.
- It does not technically guarantee one person / one vote; the group controls who receives the phone.
- It is intended for casual in-person decisions, surveys, workshops, families, friends, and small groups.
- It is not an official, audited, tamper-proof, or legally binding electronic voting system.
- Remote participation and multi-device synchronized voting are not supported.
- Anyone with control of the device or developer tools may be able to inspect or modify browser state; the tool provides a private handoff UX, not cryptographic election security.

## Dependencies

The runtime application has no third-party library dependency.

The repository uses the common `htmlapps-template` build and verification structure. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for the current notice state.

## Contributing

Bug reports and feature proposals are welcome through GitHub Issues. See [CONTRIBUTING.md](CONTRIBUTING.md) for development guidance.

## License

Copyright © 2026 ttomohisa

Licensed under the [MIT License](LICENSE).

## Version and licensing

In Help, open **About this app** for the version, UTC build time, full app license and source address. This works even in a saved HTML file with no connection. **Copy version info** copies only public build details. Input and filenames stay out of the clipboard.

## v1.0.8

Switching between English and Japanese now updates the default Yes / No choices in both setup and the start confirmation. Choices you type or paste keep their original wording, as do all choices once voting starts.
