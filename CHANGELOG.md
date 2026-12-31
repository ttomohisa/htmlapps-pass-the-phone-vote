# Changelog

## 1.0.8 - 2026-12-31

- Update the unedited Yes / No choices and the start confirmation when switching between Japanese and English during setup. Keep edited choices and ballots already in progress unchanged.

## 1.0.7 - 2026-12-27

- The app name stays available as the main heading while you work. A shorter prompt names the voting button and fits on a narrow screen.
- Hide the footer and the “Fully local processing” badge at widths up to 820px (previously 680px).
- Place the version and app license in the desktop footer. Make version details, source and the license available offline in Help on phones and desktops.
- Add a version-only copy action with a manual fallback when clipboard access is denied.

## 1.0.6

- Correct the privacy and result-action documentation, and include the files linked by both READMEs in the release ZIP.
- Show the next voter and progress on the handoff screen. Group copy, share and text export together after reveal.
- Show a single tie label when all choices receive the same count; retain leader labels for partial ties.
- Center the save-as-text and repeat-vote icons, and shorten the three basic Help steps in Japanese and English.

- Remove the header version badge. Show version, license and build time in App information on both desktop and phones, and use the shared version / license / GitHub desktop footer.

## 1.0.5

- Open the next person’s ballot directly from the neutral handoff screen with one tap; retain the first-voter and recovery ready screens, preventing accidental exposure of unfinished choices.
- Replace question/choice single-line inputs with bounded auto-growing textareas while retaining Enter/IME navigation and character limits.
- Display localized short result filenames without the editable `.txt` extension, group the optional Save disclosure and Copy/Share above a separate repeat/change setup row, and rename New vote / 新しい投票 to Change setup / 内容を変えて投票.
- Consolidate duplicate CSS declarations and remove obsolete option-number/result-action selectors, retaining the mobile 8px spacing rhythm.
- Pre-release audit: reflow textareas on device rotation, normalize pasted line breaks without interrupting IME, improve the 320px Japanese result-button wrapping, and add long-label/short-dialog/keyboard export regression checks.

## 1.0.4

- Tighten the main voting layout to an 8px spacing rhythm: remove decorative choice numbers and redundant setup copy, move limits beside the three field labels, quiet the remove controls and privacy note, and simplify the footer.
- Present a structured, escaped start confirmation; remove the abort shortcut from the completed-vote reveal screen only.
- Keep the editable filename and Save result button on one row inside an initially collapsed text-export disclosure. Preserve UTF-8 `.txt` exports and existing vote/recovery safeguards.

- Add version-gated automatic GitHub Releases on `main`: verified HTML, self-extracting HTML, ZIP, and SHA-256 checksums.
- Remove the participant-stepper +/- button borders and fills, retaining 44px touch targets and visible keyboard focus.
- Align the three quick-setup presets at equal widths on phones, replace the paste-list and text-save disclosure icons, shorten the ready-screen instruction, and reorganize result actions into compact primary and utility rows in both languages.

- Simplify the Japanese and English voting UI: hide the introductory hero after setup, remove redundant explanatory copy and question-card borders, make pasted-list entry borderless, refine the participant stepper and handoff icon, and collapse text-file export by default.
- Reject invalid manual participant counts rather than silently correcting them, and enlarge mobile dialog close and Undo hit areas.
- Scope the privacy curtain to active voting stages. Reveal and results remain visible when the page loses focus, while interrupted holds still cancel.
- Hide the “Fully local processing” badge at smartphone widths (680px and below), preserving it on desktop.

## 1.0.3

- Move build information to the end of Help while preserving existing smartphone hiding, and standardize the English local-processing wording to “Fully local processing”. Keep keyboard activation of its native disclosure from being mistaken for a backdrop click.

- Add a neutral privacy screen when switching away from an active vote/result, with explicit same-page resume and memory-only unfinished selections. Keep Back/reload/BFCache recovery neutral, cancel interrupted dialogs/reveal holds, and reject stale choice/async events.
- Move focus to neutral screen headings after transitions, respecting newer focus and dialogs; remove broad/private live announcements.
- Preserve dollar signs and placeholder-shaped question text literally in recovery messages using one-pass interpolation.

- Hide the build-information section and footer at smartphone widths (680px and below), preserving their desktop display.

- Clarify Japanese and English help by removing internal layout, implementation, and audit commentary while preserving usage guidance and cautions.

## 1.0.2 and earlier maintenance

- 1.0.2: Paused root/body background scrolling while Help, confirmation, or recovery is modal. Bounded confirmation/recovery shells keep their headers visible and let their bodies scroll through both actions on short screens, preserving existing forced-recovery decisions and vote state. Added bilingual Help/docs and source/readable/self-extract/root modal regressions. Prevented Escape from silently dismissing reload recovery before Continue/Discard, including non-cancelable native close requests, with a recovery-only Escape fallback and bilingual decision regressions.

- 1.0.1: Standardized the header language control to EN / JA with localized target-language labels and tooltips; kept Help / Close labels and tooltips localized. Added repeated-switch regression coverage.

- Added optional multiline choice-list entry with atomic validation, localized guidance/errors, guarded Undo, and no draft persistence or automatic clipboard access.
- Fixed keyboard focus falling out of the live choice list after removing a row; queued focus respects newer edits, screens, and dialogs.

- Added UTF-8 aggregate-result `.txt` downloads with an editable safe filename, using the same text as Copy/Share.
- Added temporary setup Undo for choice deletion and preset replacement, guarded against newer edits and vote/session changes.
- Fixed interrupted reveal holds, including brief Space+Tab, lost focus, hidden pages, pointer cancellation, and stale animation callbacks.
- Kept IME confirmation Enter from moving focus or adding choices.
- Kept accepted votes in memory when recovery writes fail; added persistent localized warnings and best-effort stale-snapshot cleanup with honest removal-failure disclosure.
- Added dependency-free voting and packaging regressions to required checks, including both generated variants and root-download parity.

## 1.0.0

- Promoted the release candidate to the first stable release without expanding scope.
- Re-ran final regression across vote setup, private handoff, confirmation, reveal, result actions, session recovery, destructive confirmations, and boundary values.
- Re-verified Japanese / English layouts on desktop and narrow mobile viewports, including long questions and choices.
- Re-verified aggregate-only storage, duplicate-action guards, fail-closed integrity handling, CSP/network blocking, and self-extract round-trip integrity.
- Updated version markers, release documentation, and Japanese / English screenshots for the stable release.

## 0.9.0

- Promoted the app to a release-candidate build without expanding the v1.0 scope.
- Rewrote the English and Japanese READMEs to follow the established Browser Kitty repository structure used by PDF Organizer.
- Re-ran end-to-end regression across setup, private handoff, vote confirmation, reveal, result actions, session recovery, and destructive confirmations.
- Re-checked 2-choice / 2-person minimum and 10-choice / 100-person maximum setup boundaries.
- Re-checked Japanese / English layouts on desktop and narrow mobile viewports, including long question and choice labels.
- Re-verified aggregate-only session recovery, duplicate-action guards, result percentage totals, and fail-closed integrity handling.
- Re-verified the standalone CSP/network assumptions and the self-extract payload round trip.

## 0.8.0

- Polished smartphone layouts for 320px-wide and short-height screens without changing the voting flow.
- Increased mobile tap targets for header, reveal fallback, stop-vote, confirmation, and other important controls while keeping secondary actions visually quiet.
- Added safe-area-aware spacing for mobile page/dialog bottoms.
- Hardened long-text wrapping for questions, choices, result labels, scores, badges, and English action labels.
- Stacked result label/score rows on very narrow screens to prevent collisions.
- Clarified Help content by separating fully local processing, temporary `sessionStorage` recovery, and product limitations.
- Localized participant stepper accessibility labels in Japanese and English.
- Clear question validation state immediately when the user resumes typing.

## 0.7.1

- Fixed missing result-action lock declarations that caused `ReferenceError` when copying, sharing, or starting a new vote from the result screen.
- Reset result copy/share and repeat-vote locks together with the existing operation locks so result actions cannot remain stuck after state transitions.

## 0.7.0

- Added aggregate result copy with a clipboard fallback suitable for locally opened HTML.
- Added Web Share API support when the current browser exposes the share sheet.
- Added a confirmed “Vote again with same setup” action that resets counts while preserving question, choices, and participant count.
- Kept “Create a new vote” as a separate confirmed path back to editable setup.
- Added deterministic whole-number percentage rounding whose displayed percentages total 100%.
- Added result-action concurrency guards so copy/share/repeat operations do not overlap unexpectedly.
- Updated Japanese/English help and result-screen actions.

## 0.6.0

- Added screen-state guards for ready, ballot, confirmation, handoff, and reveal actions.
- Added transactional vote confirmation so rapid repeated input cannot increment aggregate counts twice.
- Added one-time reveal transition guards for pointer and keyboard input.
- Added live aggregate integrity checks before critical transitions and session snapshots.
- Added fail-closed handling for inconsistent live vote state.
- Added a confirmed “Stop this vote” action during an active vote; cancelling leaves the session unchanged.
- Preserved question, choices, and participant count when an active vote is intentionally stopped.

## 0.5.0

- Added `sessionStorage` recovery for in-progress votes using aggregate-only state.
- Reload recovery offers explicit Continue and Discard actions.
- Never persists the current participant's unconfirmed selection or confirmation screen.
- Reloading during selection resumes that participant from the neutral ready screen.
- Added integrity validation for restored question, choices, participant count, aggregate counts, and progress.
- Completed reveal/result phases can also be restored without creating individual vote history.

## 0.4.1

- Switching from Yes / No to Custom now starts with blank custom choices instead of retaining Yes / No labels.
- Either / Or now remains selected while its two labels are edited and switches to Custom when a third choice is added.
- Made the alternate reveal action visually quieter so the primary hold-to-reveal action remains dominant.

## 0.4.0

- Added quick setup presets for Yes / No, Either / Or, and Custom votes.
- Improved keyboard-first vote creation with Enter navigation and quick choice addition.
- Added a pre-start confirmation summary for question, participant count, and choices.
- Kept existing duplicate/empty choice validation and participant bounds.
- Preserved the v0.3.x pass-the-phone privacy, reveal, and mobile scroll behavior.

## 0.3.1

- On mobile, screen transitions now scroll to the top edge of the voting card instead of the top of the page.
- The sticky header offset and reduced-motion preference are respected.

## 0.3.0

- Added a dedicated hold-to-reveal flow after everyone has voted.
- A short tap no longer reveals the result; holding for 1.2 seconds shows visible progress and then opens the tally.
- Added a confirmation-based alternate reveal path for users who cannot perform a hold gesture.
- Added a confirmation dialog before leaving results with “Create a new vote”.
- Kept counts, percentages, top-choice highlighting, and tie handling behind the reveal boundary.
- Updated Japanese/English help and documentation for the v0.3.0 reveal flow.

## 0.2.0

- Added a neutral ready screen before every participant sees the ballot.
- Added explicit answer confirmation and a “choose again” path before a vote is counted.
- Clear the pending choice and private answer DOM immediately after confirmation.
- Added browser Back handling so a previous participant’s answer screen is not restored.
- Kept the handoff screen identical regardless of the selected choice.
- Corrected the app icon so both handoff arrows read left-to-right instead of opposing each other.
- Updated Japanese/English help and documentation for the v0.2.0 handoff flow.

## 0.1.0

- Implemented the initial Pass-the-Phone Vote core flow.
- Added custom questions, 2–10 choices, and 2–100 participants.
- Added sequential voting with a neutral handoff screen that does not reveal the selected answer.
- Store aggregate option counts only; no voter-to-choice record is created.
- Added final vote counts, percentages, top-choice highlighting, and tie handling.
- Added Japanese and English UI/help.
- Added dedicated SVG favicon/application icon.
- Refined the header tagline to describe the shared-phone secret-vote workflow.
- Redrew the app icon as a phone ballot with pass-around arrows so the app purpose is clearer.
- Kept the template's single-HTML, self-extracting build, `file://`, and `connect-src 'none'` architecture.
