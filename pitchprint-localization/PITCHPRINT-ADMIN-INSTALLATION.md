# PitchPrint v10.84 Swedish localization installation

The live PitchPrint Admin account requires a separate login, so the external layout cannot be changed safely from this workspace. The files below are prepared and regression-tested; activation must be done by an authenticated PitchPrint administrator.

## Files

- Layout/template: `pitchprint-template-v10.84-CREATOR-SUBMIT-DRAFT-FIX.txt`
- Custom JavaScript addition: `pitchprint-localization/pitchprint-admin-custom-javascript-v10.84-sv.js`

## Safe installation

1. Sign in to PitchPrint Admin and open **Layouts**.
2. Find the layout currently assigned to the live public and Creator editor tags. Record its layout name, ID, tags, and design mappings before changing anything.
3. Duplicate the active layout. Do not edit the only live copy first.
4. Export or copy the active layout/template and save it as the rollback backup.
5. Compare the duplicate with `pitchprint-template-v10.84-CREATOR-SUBMIT-DRAFT-FIX.txt`. Preserve any newer non-language behavior. Apply only the locale-aware bindings and Swedish copy from the prepared file if the active version has moved beyond v10.84.
6. Open **Settings → Custom JavaScript**. Back up the full existing script.
7. Append the complete contents of `pitchprint-admin-custom-javascript-v10.84-sv.js` after the existing script. Do not replace unrelated code. The addition merges `PPCLIENT.langEdits`, preserves nested settings, runs only for Swedish, and leaves explicit English unchanged.
8. Assign the duplicate layout to a preview-only test tag. Do not change design IDs, project IDs, product mappings, or live tags.
9. Verify public and Creator editors in Swedish on desktop, tablet, and mobile. Verify image upload, text editing, front/back navigation, preview, save/edit, Creator draft/review, and the public cart handoff without creating a paid order or submitting a real Creator product.
10. Verify the editor with `langCode: "en"`; English fallbacks must remain English.
11. Only after verification, move the existing live tags from the old layout to the tested duplicate while preserving every current design mapping.

## Rollback

1. Restore the previous layout/tag assignment.
2. Restore the backed-up Custom JavaScript.
3. Clear the PitchPrint/editor cache if provided by the Admin UI.
4. Reopen both public and Creator editors and verify the previous layout is active.

Do not mark the external PitchPrint update complete until the active layout name and ID have been recorded and the rendered editor has been verified.
