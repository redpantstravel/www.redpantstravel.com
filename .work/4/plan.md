# Plan: ask how visitors found the agency

## Findings

- The quote form in `index.html` posts every named field to Formspree, so a new field needs no script change.
- The privacy policy already covers the details written in the form.

## Approach

- Add a full-width optional dropdown labeled "¿Cómo nos conociste? (opcional)" before the notes field.
- Name the field `como_nos_conociste` and start it on an empty "Elige una opción".
- Options: Recomendación, Instagram, Facebook, Threads, Google, WhatsApp, Ya soy cliente, Otro.

## Validation

- Submit the form against a local stand-in for Formspree, with and without an answer.
- Check the layout at phone and desktop widths.
