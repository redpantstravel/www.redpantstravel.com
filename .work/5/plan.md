# Plan: record the offer and button behind each contact

## Findings

- `assets/js/sitio.js` sends `whatsapp_click` and `generate_lead` without details.
- WhatsApp links appear in three places: the top of the page, the quote section and the footer.
- The form already stores the chosen promotion in the hidden `promocion` field.
- The newsletter form opens Mailchimp in a new tab, so the site cannot tell whether a signup is completed.

## Approach

- Send `ubicacion` with `whatsapp_click`: `portada`, `cotizar` or `pie`.
- Send `destino` and `promocion` with `generate_lead`. Read both before the form is reset.
- Send `sign_up` when the newsletter form is submitted.
- State in the privacy policy that the chosen destination and promotion go to Google, and that name, email, phone and notes do not.
- Describe the new details in the Analytics section of `README.md`.
- Start after the social links change merges, because both edit the footer.

## After release

Register `ubicacion`, `destino` and `promocion` as custom dimensions in Google Analytics, once the site owner approves the account change.

## Validation

- Check in a local browser test that each event carries the expected details and no typed form content.
- Confirm the events in Google Analytics Realtime after release.
