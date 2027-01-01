# Plan: social link icons and Threads

Issue: #8

## Decisions

- Show an icon and a text label for each link, so the links stay readable and accessible.
- Use the Simple Icons SVG files (CC0), stored in `_includes/iconos/` and inlined at build time.
- Replace X with Threads at https://www.threads.com/@redpants.travel. The profile links to the same Instagram account as the site.

## Changes

- `_layouts/base.html`: update the "Síguenos" list.
- `assets/css/sitio.css`: align and size the icons.
- `_includes/iconos/`: add the three icons.

## Validation

- Build the site with Jekyll.
- Check links, icon size and horizontal overflow at 1200 px and 390 px.
- Confirm no X profile link remains in the built site.
