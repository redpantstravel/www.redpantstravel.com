# www.redpantstravel.com

Landing page for Red Pants Travel. GitHub Pages builds it from the `main` branch.

## Update promotions
1. Open `_data/promociones.yml` on GitHub and click the pencil icon.
2. Copy an existing block and change the text. `destino` must match a name in `_data/destinos.yml`.
3. Set `ocultar_despues_de` to the last day it should show (`YYYY-MM-DD`). It then hides itself. If every promotion has expired, the whole section hides.
4. Update `revisado` with today's date, then click **Commit changes**.

## Update photos
1. Upload the photo to `assets/img` (JPG, about 1200 px wide; HEIC does not work on the web).
2. Add a line to `_data/fotos.yml`. `ancha: true` makes it double width.

Destination cards are in `_data/destinos.yml`. The WhatsApp link, form, newsletter and analytics settings are in `_config.yml`. The rest of the text is in `index.html`.

## Tagged links
Use these links instead of the plain address, so Google Analytics shows where each visitor came from.

| Place | Link |
| --- | --- |
| Instagram profile | `https://www.redpantstravel.com/?utm_source=instagram&utm_medium=social&utm_campaign=perfil` |
| Facebook page | `https://www.redpantstravel.com/?utm_source=facebook&utm_medium=social&utm_campaign=perfil` |
| Threads profile | `https://www.redpantstravel.com/?utm_source=threads&utm_medium=social&utm_campaign=perfil` |
| WhatsApp messages | `https://www.redpantstravel.com/?utm_source=whatsapp&utm_medium=mensaje&utm_campaign=directo` |
| Email signature | `https://www.redpantstravel.com/?utm_source=correo&utm_medium=email&utm_campaign=firma` |
| Newsletter | `https://www.redpantstravel.com/?utm_source=mailchimp&utm_medium=email&utm_campaign=boletin` |

To track a single post or promotion, change only the last part, such as `utm_campaign=crucero_enero`. Use lowercase letters without accents or spaces, because Analytics counts `Instagram` and `instagram` as different sources. See the results under Reports, Acquisition, Traffic acquisition.

## Analytics
Google Analytics (GA4) uses the `analytics` ID in `_config.yml`. Besides page views, the site sends two events:
- `generate_lead`: a quote request was sent successfully.
- `whatsapp_click`: someone tapped a WhatsApp link.

Mark both as key events in Google Analytics to see them as results. If you change what is tracked, update `politica-de-privacidad.html` too.

## Old site
The blog that was here until January 2027 is saved on the `old-site-backup` branch.
