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

## Old site
The blog that was here until January 2027 is saved on the `old-site-backup` branch.
