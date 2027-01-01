# Plan: tagged links for social profiles and email

## Findings

- Google Analytics reads `utm_source`, `utm_medium` and `utm_campaign` from the link, so the site code needs no change.
- The README is the place where the site owner looks up routine updates.

## Approach

Add a "Tagged links" section to `README.md` with these links:

| Place | Source | Medium | Campaign |
| --- | --- | --- | --- |
| Instagram profile | `instagram` | `social` | `perfil` |
| Facebook page | `facebook` | `social` | `perfil` |
| Threads profile | `threads` | `social` | `perfil` |
| WhatsApp messages | `whatsapp` | `mensaje` | `directo` |
| Email signature | `correo` | `email` | `firma` |
| Newsletter | `mailchimp` | `email` | `boletin` |

Document how to change the campaign for a single post or promotion, such as `utm_campaign=crucero_enero`.

## Validation

- Open each link and confirm the source in Google Analytics Realtime.
