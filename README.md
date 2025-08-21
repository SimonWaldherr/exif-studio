# EXIF Studio

A lightweight, client‑side EXIF reader and editor that runs entirely in your browser. No uploads. Just open `index.html` and work with your images locally.

## Features
- View EXIF data (via ExifReader)
- Remove all metadata
  - JPEG: lossless removal via piexifjs
  - Other formats (PNG/WEBP/…): re-encode via Canvas to drop metadata
- Overwrite specific EXIF fields (JPEG only)
  - DateTimeOriginal, Artist, Make, Model, Orientation, GPS Latitude/Longitude, Copyright
- Drag & drop, language switch (Deutsch/English), light/dark/auto theme

## Usage
1. Open `index.html` in a modern browser (Chrome, Edge, Firefox, Safari).
2. Drop an image or choose a file.
3. Inspect EXIF in the right panel.
4. Choose one of the actions:
   - “Remove all EXIF & download” → strips metadata (lossless for JPEG, re-encode otherwise)
   - “Overwrite specific fields (JPEG only)” → set fields and download
   - “Download without metadata” → re-encode to remove metadata (any format)

Notes
- Overwrite is enabled only for JPEG files (piexif limitation).
- Re-encoding may slightly change file size/quality and strip color profiles; current quality is 0.92.
- All processing happens locally in your browser; files are not uploaded.

## Supported formats
- Read EXIF: most common image formats supported by ExifReader
- Write/overwrite EXIF: JPEG only
- Strip metadata: any format (JPEG via piexif remove; others via Canvas re-encode)

## Development
- Single file app: `index.html`
- Third‑party libraries loaded via CDN:
  - ExifReader: https://github.com/mattiasw/ExifReader
  - piexifjs: https://github.com/hMatoba/piexifjs

Optional local server (if your setup restricts opening local files):
- Python: `python3 -m http.server 8080`
- Node: any static file server (e.g. `npx http-server`)

## License
No license specified yet.