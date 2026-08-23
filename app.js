/* EXIF Studio 2.0 — client-side image privacy workspace */
(() => {
  'use strict';

  const APP_STORAGE = 'exif-studio:v2:';
  const MAX_CANVAS_PIXELS = 80_000_000;
  const DRAFT_KEYS = ['date', 'artist', 'copyright', 'make', 'model', 'orientation', 'latitude', 'longitude'];
  const DEFAULT_EXPORT_SETTINGS = {
    policy: 'selective',
    removeGps: true,
    removeMaker: false,
    removeThumbnail: false,
    removeOrientation: false,
    outputFormat: 'original',
    quality: 0.92,
    maxWidth: '',
    maxHeight: '',
    normalizeOrientation: true,
    qrEnabled: false,
    qrMode: 'manual',
    qrPosition: 'br',
    qrText: '',
    qrSize: 18,
    qrOpacity: 0.92,
    brightness: 1,
    contrast: 1,
    saturation: 1,
    hue: 0
  };

  const translations = {
    de: {
      localOnly: 'Bildverarbeitung lokal', language: 'Sprache', addImages: 'Bilder hinzufügen', workspaceLabel: 'ARBEITSFLÄCHE',
      readyTitle: 'Bereit für dein Bild.', zoomOut: '− Zoom', fitImage: 'Einpassen', zoomIn: '+ Zoom',
      dropTitle: 'Bild hierher ziehen', dropBody: 'oder Dateien von deinem Gerät auswählen', selectImages: 'Bilder auswählen',
      formatNote: 'JPEG, PNG, WebP und weitere Browser-Formate', dropOverlay: 'Zum Import loslassen', previewAdjusted: 'Vorschau mit Anpassungen',
      quickClean: 'Schnell bereinigen', quickCleanHint: 'Metadaten entfernen & herunterladen', inspectMetadata: 'Metadaten prüfen',
      inspectMetadataHint: 'Details, Standort und Rechte ansehen', exportImage: 'Bild exportieren', exportImageHint: 'Deine aktuellen Einstellungen verwenden',
      studioLabel: 'STUDIO', inspectorTitle: 'Bildkontrolle', tabOverview: 'Überblick', tabMetadata: 'Metadaten', tabEdit: 'Bearbeiten', tabExport: 'Export',
      overviewEmptyTitle: 'Deine Bildzentrale', overviewEmptyBody: 'Importiere ein Bild, um Metadaten zu prüfen, anzupassen oder sicher zu entfernen.',
      privacyCheck: 'DATENSCHUTZ-CHECK', imageAtAGlance: 'Auf einen Blick', allMetadata: 'Alle Metadaten', exportSetup: 'Export-Setup', adjust: 'Anpassen',
      searchMetadata: 'Metadaten durchsuchen', metadataIntro: 'Die Werte werden ausschließlich in deinem Browser gelesen.',
      detailsKicker: 'ANGABEN', editDetails: 'Bilddetails', editDetailsIntro: 'Nur geänderte Werte werden beim Export geschrieben.',
      captureDate: 'Aufnahmedatum', artist: 'Urheber:in', copyright: 'Copyright', cameraMake: 'Kamerahersteller', cameraModel: 'Kameramodell', orientation: 'Ausrichtung',
      unchanged: 'Unverändert', orientationNormal: '1 · Normal', orientation180: '3 · 180°', orientation90cw: '6 · 90° rechts', orientation90ccw: '8 · 90° links',
      locationKicker: 'STANDORT', locationTitle: 'GPS-Daten', locationOverviewTitle: 'Auf der Karte', removeLocation: 'Entfernen', locationIntro: 'Passe den Standort präzise an oder entferne ihn vor dem Teilen.',
      latitude: 'Breitengrad', longitude: 'Längengrad', mapHelp: 'Klicke auf die Karte oder verschiebe den Marker.', locationNoData: 'Dieses Bild enthält keine GPS-Koordinaten.', locationCoordinates: 'GPS · {lat}, {lon}', locationExportRemoved: 'Im Export entfernt', locationExportKept: 'Im Export enthalten', autoShowMap: 'Standort automatisch auf Karte zeigen', autoShowMapHint: 'Bei Bildern mit GPS-Daten laden', locationMapInOverview: 'Die interaktive Karte befindet sich im Überblick.', openLocationEditor: 'Koordinaten ändern', goToMap: 'Zur Karte', mapHidden: 'Die Karte ist für dieses Bild ausgeblendet.', mapOnlineInfo: 'MapLibre lädt Kartendaten online; Bilddaten bleiben lokal.', mapRenderEngine: 'Kartendarstellung',
      adjustmentsKicker: 'BILD', adjustmentsTitle: 'Feine Anpassungen', reset: 'Zurücksetzen', brightness: 'Helligkeit', contrast: 'Kontrast', saturation: 'Sättigung', hue: 'Farbton',
      deliveryKicker: 'AUSGABE', deliveryTitle: 'Export vorbereiten', exportIntro: 'Lege fest, welche Informationen dein Bild begleiten dürfen.', metadataPolicy: 'Metadaten-Strategie',
      policyClean: 'Alles entfernen', policyCleanHint: 'Sicher teilen — ohne EXIF, GPS oder Profil.', policySelective: 'Gezielt steuern', policySelectiveHint: 'Gewählte Daten behalten, entfernen oder ändern.',
      policyPreserve: 'Original bewahren', policyPreserveHint: 'Metadaten unverändert mitnehmen, wo möglich.', removeCategories: 'Entfernen',
      removeGps: 'Standort', removeMaker: 'Kamera-Notizen', removeThumbnail: 'Vorschaubild', thumbnailHint: 'eingebettete Miniatur', removeOrientation: 'Ausrichtung',
      imageOutput: 'Bildausgabe', format: 'Format', formatOriginal: 'Originalformat', quality: 'Qualität', maxWidth: 'Max. Breite', maxHeight: 'Max. Höhe', normalizeOrientation: 'Pixel automatisch ausrichten',
      qrTitle: 'QR-Wasserzeichen', qrEnable: 'QR-Wasserzeichen aktivieren', qrContent: 'Inhalt', qrManual: 'Text oder Link', qrAuto: 'Bildinfos automatisch', qrPosition: 'Position',
      bottomRight: 'Unten rechts', bottomLeft: 'Unten links', topRight: 'Oben rechts', topLeft: 'Oben links', qrText: 'Text oder URL', qrSize: 'Größe', qrOpacity: 'Deckkraft',
      selectImageFirst: 'Wähle zuerst ein Bild aus.', exportCurrent: 'Aktuelles Bild exportieren', queueKicker: 'WARTESCHLANGE', images: 'Bilder', clearAll: 'Alle entfernen', exportAll: 'Alle exportieren', queueEmpty: 'Importierte Bilder erscheinen hier.',
      loaded: 'geladen', loading: 'wird gelesen', failed: 'Fehler', processing: 'Verarbeite…', success: 'Fertig',
      unsupportedFiles: 'Nicht unterstützte Dateien wurden übersprungen.', imageLoaded: 'Bild geladen.', noImage: 'Kein Bild ausgewählt.',
      exportStarted: 'Export wird vorbereitet…', exportReady: 'Export fertig. Dein Original bleibt unverändert.', batchStarted: 'Batch-Export wird vorbereitet…', batchReady: 'ZIP-Datei fertig.',
      exportFailed: 'Der Export konnte nicht erstellt werden.', batchPartial: 'Einige Bilder konnten nicht exportiert werden.', cleanReady: 'Metadaten wurden entfernt. Dein Original bleibt unverändert.',
      metadataCopied: 'Metadaten in die Zwischenablage kopiert.', copyFailed: 'Kopieren war in diesem Browser nicht möglich.', noMetadata: 'Keine lesbaren Metadaten gefunden.',
      privacySafeTitle: 'Gut geschützt', privacySafeDesc: 'Im Bild wurden keine offensichtlichen Standort-, Kamera- oder Urheberdaten gefunden.', privacyAlertTitle: 'Daten vor dem Teilen prüfen', privacyAlertDesc: 'Dieses Bild enthält Informationen, die Rückschlüsse auf Aufnahmeort oder Ausrüstung zulassen können.',
      signalLocation: 'Standort', signalCamera: 'Kamera', signalAuthor: 'Urheberrecht', signalTime: 'Zeitpunkt', signalNone: 'Keine kritischen Daten',
      factFile: 'Datei', factCapture: 'Aufnahme', factCamera: 'Kamera', factLocation: 'Standort', factDimensions: 'Abmessungen', factSize: 'Dateigröße',
      preserveSummary: 'Originalformat und verfügbare Metadaten werden bewahrt.', cleanSummary: 'Eine neue, bereinigte Kopie wird erstellt.', selectiveSummary: 'Gewählte Daten werden entfernt oder gezielt aktualisiert.',
      losslessSummary: 'Bei JPEG ohne Bildanpassung bleibt die Pixelqualität erhalten.', reencodeSummary: 'Bild wird für diese Ausgabe neu gerendert.',
      mapUnavailable: 'Die Karte konnte nicht geladen werden. Koordinaten können weiterhin manuell eingegeben werden.',
      missingQrText: 'Für das QR-Wasserzeichen fehlt noch Text oder ein Link.', invalidLocation: 'GPS-Werte müssen innerhalb der gültigen Koordinaten liegen.', imageTooLarge: 'Das Bild ist für die sichere Verarbeitung in diesem Browser zu groß.',
      metadataNotWritable: 'Metadaten können für dieses Ausgabeformat nicht eingebettet werden; sie werden bei der Neurenderung entfernt.',
      exportNameOriginal: 'original', exportNameClean: 'bereinigt', exportNameEdited: 'export', metadataGroupCapture: 'Aufnahme', metadataGroupDevice: 'Kamera & Software', metadataGroupLocation: 'Standort', metadataGroupRights: 'Rechte & Autor', metadataGroupTechnical: 'Technische Daten', metadataGroupOther: 'Weitere Daten',
      queuedOf: 'von', image: 'Bild', deleteImage: 'Bild entfernen', exportWorking: 'Export läuft', themeLabel: 'Darstellung', themeAuto: 'Automatisch', themeLight: 'Hell', themeDark: 'Dunkel',
      locationCleared: 'GPS-Daten für dieses Bild werden beim Export entfernt.', adjustmentsReset: 'Bildanpassungen zurückgesetzt.', metadataReadError: 'Metadaten konnten nicht vollständig gelesen werden.', originalDownload: 'Unveränderte Originaldatei wird heruntergeladen.'
    },
    en: {
      localOnly: 'Image processing stays local', language: 'Language', addImages: 'Add images', workspaceLabel: 'WORKSPACE',
      readyTitle: 'Ready for your image.', zoomOut: '− Zoom', fitImage: 'Fit', zoomIn: '+ Zoom',
      dropTitle: 'Drop an image here', dropBody: 'or choose files from your device', selectImages: 'Choose images',
      formatNote: 'JPEG, PNG, WebP, and other browser formats', dropOverlay: 'Release to import', previewAdjusted: 'Preview with adjustments',
      quickClean: 'Quick clean', quickCleanHint: 'Remove metadata & download', inspectMetadata: 'Inspect metadata',
      inspectMetadataHint: 'See details, location, and rights', exportImage: 'Export image', exportImageHint: 'Use your current settings',
      studioLabel: 'STUDIO', inspectorTitle: 'Image control', tabOverview: 'Overview', tabMetadata: 'Metadata', tabEdit: 'Edit', tabExport: 'Export',
      overviewEmptyTitle: 'Your image hub', overviewEmptyBody: 'Import an image to inspect, adjust, or safely remove metadata.',
      privacyCheck: 'PRIVACY CHECK', imageAtAGlance: 'At a glance', allMetadata: 'All metadata', exportSetup: 'Export setup', adjust: 'Adjust',
      searchMetadata: 'Search metadata', metadataIntro: 'Values are read exclusively in your browser.',
      detailsKicker: 'DETAILS', editDetails: 'Image details', editDetailsIntro: 'Only changed values are written on export.',
      captureDate: 'Capture date', artist: 'Creator', copyright: 'Copyright', cameraMake: 'Camera make', cameraModel: 'Camera model', orientation: 'Orientation',
      unchanged: 'Unchanged', orientationNormal: '1 · Normal', orientation180: '3 · 180°', orientation90cw: '6 · 90° clockwise', orientation90ccw: '8 · 90° counter-clockwise',
      locationKicker: 'LOCATION', locationTitle: 'GPS data', locationOverviewTitle: 'On the map', removeLocation: 'Remove', locationIntro: 'Adjust a location precisely or remove it before sharing.',
      latitude: 'Latitude', longitude: 'Longitude', mapHelp: 'Click the map or drag the marker.', locationNoData: 'This image does not contain GPS coordinates.', locationCoordinates: 'GPS · {lat}, {lon}', locationExportRemoved: 'Removed on export', locationExportKept: 'Included on export', autoShowMap: 'Show location on the map automatically', autoShowMapHint: 'Load for images with GPS data', locationMapInOverview: 'The interactive map lives in Overview.', openLocationEditor: 'Edit coordinates', goToMap: 'Go to map', mapHidden: 'The map is hidden for this image.', mapOnlineInfo: 'MapLibre loads map data online; image data remains local.', mapRenderEngine: 'Map rendering',
      adjustmentsKicker: 'IMAGE', adjustmentsTitle: 'Fine adjustments', reset: 'Reset', brightness: 'Brightness', contrast: 'Contrast', saturation: 'Saturation', hue: 'Hue',
      deliveryKicker: 'OUTPUT', deliveryTitle: 'Prepare export', exportIntro: 'Choose which information may travel with your image.', metadataPolicy: 'Metadata policy',
      policyClean: 'Remove everything', policyCleanHint: 'Share safely — no EXIF, GPS, or profile.', policySelective: 'Control precisely', policySelectiveHint: 'Keep, remove, or change selected data.',
      policyPreserve: 'Preserve original', policyPreserveHint: 'Keep metadata untouched where possible.', removeCategories: 'Remove',
      removeGps: 'Location', removeMaker: 'Camera notes', removeThumbnail: 'Thumbnail', thumbnailHint: 'embedded preview', removeOrientation: 'Orientation',
      imageOutput: 'Image output', format: 'Format', formatOriginal: 'Original format', quality: 'Quality', maxWidth: 'Max. width', maxHeight: 'Max. height', normalizeOrientation: 'Auto-orient pixels',
      qrTitle: 'QR watermark', qrEnable: 'Enable QR watermark', qrContent: 'Content', qrManual: 'Text or link', qrAuto: 'Image info automatically', qrPosition: 'Position',
      bottomRight: 'Bottom right', bottomLeft: 'Bottom left', topRight: 'Top right', topLeft: 'Top left', qrText: 'Text or URL', qrSize: 'Size', qrOpacity: 'Opacity',
      selectImageFirst: 'Select an image first.', exportCurrent: 'Export current image', queueKicker: 'QUEUE', images: 'images', clearAll: 'Remove all', exportAll: 'Export all', queueEmpty: 'Imported images will appear here.',
      loaded: 'loaded', loading: 'reading', failed: 'error', processing: 'Processing…', success: 'Done',
      unsupportedFiles: 'Unsupported files were skipped.', imageLoaded: 'Image loaded.', noImage: 'No image selected.',
      exportStarted: 'Preparing export…', exportReady: 'Export complete. Your original remains unchanged.', batchStarted: 'Preparing batch export…', batchReady: 'ZIP file ready.',
      exportFailed: 'The export could not be created.', batchPartial: 'Some images could not be exported.', cleanReady: 'Metadata removed. Your original remains unchanged.',
      metadataCopied: 'Metadata copied to clipboard.', copyFailed: 'Copying is not available in this browser.', noMetadata: 'No readable metadata found.',
      privacySafeTitle: 'Well protected', privacySafeDesc: 'No obvious location, camera, or creator data was found in this image.', privacyAlertTitle: 'Check data before sharing', privacyAlertDesc: 'This image contains information that can reveal its location or capture equipment.',
      signalLocation: 'Location', signalCamera: 'Camera', signalAuthor: 'Copyright', signalTime: 'Timestamp', signalNone: 'No critical data',
      factFile: 'File', factCapture: 'Capture', factCamera: 'Camera', factLocation: 'Location', factDimensions: 'Dimensions', factSize: 'File size',
      preserveSummary: 'Original format and available metadata are retained.', cleanSummary: 'A new, cleaned copy will be created.', selectiveSummary: 'Selected data will be removed or updated.',
      losslessSummary: 'For JPEG without image adjustments, pixel quality stays intact.', reencodeSummary: 'The image will be rendered again for this output.',
      mapUnavailable: 'The map could not be loaded. Coordinates can still be entered manually.',
      missingQrText: 'Add text or a link for the QR watermark first.', invalidLocation: 'GPS values must be valid coordinates.', imageTooLarge: 'This image is too large to process safely in this browser.',
      metadataNotWritable: 'Metadata cannot be embedded in this output format; it is removed during rendering.',
      exportNameOriginal: 'original', exportNameClean: 'clean', exportNameEdited: 'export', metadataGroupCapture: 'Capture', metadataGroupDevice: 'Camera & software', metadataGroupLocation: 'Location', metadataGroupRights: 'Rights & creator', metadataGroupTechnical: 'Technical data', metadataGroupOther: 'Other data',
      queuedOf: 'of', image: 'image', deleteImage: 'Remove image', exportWorking: 'Export in progress', themeLabel: 'Appearance', themeAuto: 'Automatic', themeLight: 'Light', themeDark: 'Dark',
      locationCleared: 'GPS data for this image will be removed on export.', adjustmentsReset: 'Image adjustments reset.', metadataReadError: 'Metadata could not be fully read.', originalDownload: 'The unmodified original file will be downloaded.'
    }
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const byId = (id) => document.getElementById(id);
  const clone = (value) => JSON.parse(JSON.stringify(value));

  const state = {
    language: safeStorageGet(`${APP_STORAGE}language`) || (navigator.language || 'de').slice(0, 2),
    theme: safeStorageGet(`${APP_STORAGE}theme`) || 'auto',
    files: [],
    activeIndex: -1,
    activeTab: 'overview',
    zoom: 1,
    loadVersion: 0,
    processing: false,
    map: null,
    mapMarker: null,
    autoShowLocationMap: safeStorageGet(`${APP_STORAGE}auto-show-location-map`) !== 'false',
    mapLibrePromise: null,
    exportSettings: loadExportSettings()
  };

  if (!translations[state.language]) state.language = 'de';

  function safeStorageGet(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function safeStorageSet(key, value) {
    try { localStorage.setItem(key, value); } catch { /* settings are optional */ }
  }

  function loadExportSettings() {
    try {
      return { ...DEFAULT_EXPORT_SETTINGS, ...(JSON.parse(safeStorageGet(`${APP_STORAGE}settings`) || '{}')) };
    } catch {
      return { ...DEFAULT_EXPORT_SETTINGS };
    }
  }

  function saveExportSettings() {
    safeStorageSet(`${APP_STORAGE}settings`, JSON.stringify(state.exportSettings));
  }

  function t(key, vars = {}) {
    let value = translations[state.language]?.[key] || translations.de[key] || key;
    for (const [name, replacement] of Object.entries(vars)) value = value.replaceAll(`{${name}}`, String(replacement));
    return value;
  }

  function getActiveItem() {
    return state.activeIndex >= 0 ? state.files[state.activeIndex] || null : null;
  }

  function stableItemId() {
    if (window.crypto?.randomUUID) return crypto.randomUUID();
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return '—';
    const units = ['B', 'KB', 'MB', 'GB'];
    const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
    return `${(bytes / (1024 ** index)).toLocaleString(state.language, { maximumFractionDigits: index ? 1 : 0 })} ${units[index]}`;
  }

  function cleanFilename(name) {
    return (name || t('image')).replace(/[\\/:*?"<>|]/g, '-').replace(/\s+/g, ' ').trim() || t('image');
  }

  function filenameBase(name) {
    const clean = cleanFilename(name);
    return clean.replace(/\.[^.]+$/, '') || t('image');
  }

  function isJpeg(mime) {
    return /^image\/(jpeg|jpg)$/i.test(mime || '');
  }

  function getFileMime(file) {
    return file?.type || 'image/jpeg';
  }

  function extensionForMime(mime, fallbackName = '') {
    const known = { 'image/jpeg': 'jpg', 'image/jpg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'image/avif': 'avif' };
    if (known[mime]) return known[mime];
    const fromName = cleanFilename(fallbackName).split('.').pop();
    return fromName && fromName !== cleanFilename(fallbackName) ? fromName.toLowerCase() : 'img';
  }

  function mimeFromDataUrl(dataUrl) {
    return /^data:([^;,]+)/i.exec(dataUrl || '')?.[1]?.toLowerCase() || 'image/png';
  }

  function dataUrlToBlob(dataUrl) {
    const [header, encoded = ''] = String(dataUrl).split(',');
    const mime = /data:([^;]+)/.exec(header)?.[1] || 'application/octet-stream';
    const binary = atob(encoded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    return new Blob([bytes], { type: mime });
  }

  function readAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error || new Error('Could not read file'));
      reader.readAsDataURL(file);
    });
  }

  function downloadBlob(blob, name) {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = name;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
  }

  function toast(message, type = 'info') {
    const region = byId('toastRegion');
    const item = document.createElement('div');
    item.className = `toast ${type}`;
    const icon = document.createElement('span');
    icon.className = 'toast-icon';
    icon.textContent = type === 'success' ? '✓' : type === 'error' ? '!' : '●';
    const text = document.createElement('span');
    text.textContent = message;
    item.append(icon, text);
    region.appendChild(item);
    window.setTimeout(() => item.remove(), 4200);
  }

  function applyLanguage(language) {
    state.language = translations[language] ? language : 'de';
    document.documentElement.lang = state.language;
    byId('langSelect').value = state.language;
    byId('langSelect').setAttribute('aria-label', t('language'));
    document.title = state.language === 'de' ? 'EXIF Studio 2.0 — Next Gen' : 'EXIF Studio 2.0 — Next Gen';
    $$('[data-i18n]').forEach((element) => { element.textContent = t(element.dataset.i18n); });
    $$('[data-i18n-placeholder]').forEach((element) => { element.placeholder = t(element.dataset.i18nPlaceholder); });
    byId('themeToggle').title = `${t('themeLabel')}: ${t(`theme${capitalize(state.theme)}`)}`;
    byId('themeToggle').setAttribute('aria-label', byId('themeToggle').title);
    safeStorageSet(`${APP_STORAGE}language`, state.language);
    renderAll();
  }

  function capitalize(value) { return String(value).charAt(0).toUpperCase() + String(value).slice(1); }

  function applyTheme(theme) {
    state.theme = ['auto', 'light', 'dark'].includes(theme) ? theme : 'auto';
    const prefersLight = window.matchMedia?.('(prefers-color-scheme: light)').matches;
    document.documentElement.classList.toggle('light', state.theme === 'light' || (state.theme === 'auto' && prefersLight));
    const icon = $('.theme-icon');
    icon.textContent = state.theme === 'dark' ? '☾' : state.theme === 'light' ? '☀' : '◐';
    byId('themeToggle').title = `${t('themeLabel')}: ${t(`theme${capitalize(state.theme)}`)}`;
    byId('themeToggle').setAttribute('aria-label', byId('themeToggle').title);
    safeStorageSet(`${APP_STORAGE}theme`, state.theme);
  }

  function initializeExportControls() {
    const s = state.exportSettings;
    $('input[name="metadataPolicy"][value="' + s.policy + '"]')?.click();
    byId('removeGps').checked = Boolean(s.removeGps);
    byId('removeMaker').checked = Boolean(s.removeMaker);
    byId('removeThumbnail').checked = Boolean(s.removeThumbnail);
    byId('removeOrientation').checked = Boolean(s.removeOrientation);
    byId('outputFormat').value = s.outputFormat;
    byId('quality').value = s.quality;
    byId('maxWidth').value = s.maxWidth;
    byId('maxHeight').value = s.maxHeight;
    byId('normalizeOrientation').checked = Boolean(s.normalizeOrientation);
    byId('qrEnabled').checked = Boolean(s.qrEnabled);
    byId('qrMode').value = s.qrMode;
    byId('qrPosition').value = s.qrPosition;
    byId('qrText').value = s.qrText;
    byId('qrSize').value = s.qrSize;
    byId('qrOpacity').value = s.qrOpacity;
    byId('brightness').value = s.brightness;
    byId('contrast').value = s.contrast;
    byId('saturation').value = s.saturation;
    byId('hue').value = s.hue;
    refreshSettingsUI();
  }

  function collectExportSettings() {
    return {
      policy: $('input[name="metadataPolicy"]:checked')?.value || 'selective',
      removeGps: byId('removeGps').checked,
      removeMaker: byId('removeMaker').checked,
      removeThumbnail: byId('removeThumbnail').checked,
      removeOrientation: byId('removeOrientation').checked,
      outputFormat: byId('outputFormat').value,
      quality: Number(byId('quality').value),
      maxWidth: byId('maxWidth').value.trim(),
      maxHeight: byId('maxHeight').value.trim(),
      normalizeOrientation: byId('normalizeOrientation').checked,
      qrEnabled: byId('qrEnabled').checked,
      qrMode: byId('qrMode').value,
      qrPosition: byId('qrPosition').value,
      qrText: byId('qrText').value,
      qrSize: Number(byId('qrSize').value),
      qrOpacity: Number(byId('qrOpacity').value),
      brightness: Number(byId('brightness').value),
      contrast: Number(byId('contrast').value),
      saturation: Number(byId('saturation').value),
      hue: Number(byId('hue').value)
    };
  }

  function onExportSettingsChange() {
    state.exportSettings = collectExportSettings();
    saveExportSettings();
    refreshSettingsUI();
    renderPreviewAdjustments();
    renderOverview();
  }

  function refreshSettingsUI() {
    const settings = collectExportSettings();
    $$('.choice-card').forEach((card) => card.classList.toggle('is-selected', $('input', card)?.checked));
    byId('selectiveOptions').hidden = settings.policy !== 'selective';
    byId('qrOptions').hidden = !settings.qrEnabled;
    byId('qualityValue').value = `${Math.round(settings.quality * 100)}%`;
    byId('brightnessValue').value = `${Math.round(settings.brightness * 100)}%`;
    byId('contrastValue').value = `${Math.round(settings.contrast * 100)}%`;
    byId('saturationValue').value = `${Math.round(settings.saturation * 100)}%`;
    byId('hueValue').value = `${settings.hue}°`;
    byId('qrSizeValue').value = `${settings.qrSize}%`;
    byId('qrOpacityValue').value = `${Math.round(settings.qrOpacity * 100)}%`;
    byId('qualityField').style.opacity = settings.outputFormat === 'image/png' ? '.45' : '1';
  }

  function filesFromList(fileList) {
    return [...fileList].filter((file) => file.type.startsWith('image/') || /\.(jpe?g|png|webp|gif|avif|heic|heif)$/i.test(file.name));
  }

  function addFiles(fileList) {
    const accepted = filesFromList(fileList);
    if (!accepted.length) {
      toast(t('unsupportedFiles'), 'error');
      return;
    }
    const skipped = fileList.length - accepted.length;
    const startIndex = state.files.length;
    for (const file of accepted) {
      state.files.push({
        id: stableItemId(),
        file,
        url: URL.createObjectURL(file),
        tags: null,
        orientation: 1,
        dimensions: null,
        draft: null,
        status: 'loading',
        exportStatus: ''
      });
    }
    if (state.activeIndex === -1) selectItem(startIndex);
    renderQueue();
    if (skipped) toast(t('unsupportedFiles'), 'info');
  }

  function clearAllFiles() {
    state.files.forEach((item) => URL.revokeObjectURL(item.url));
    state.files = [];
    state.activeIndex = -1;
    state.zoom = 1;
    state.loadVersion += 1;
    byId('previewImage').removeAttribute('src');
    renderAll();
  }

  function removeFile(index) {
    const item = state.files[index];
    if (!item) return;
    URL.revokeObjectURL(item.url);
    state.files.splice(index, 1);
    if (!state.files.length) {
      state.activeIndex = -1;
      state.loadVersion += 1;
      byId('previewImage').removeAttribute('src');
    } else if (index < state.activeIndex) {
      state.activeIndex -= 1;
    } else if (index === state.activeIndex) {
      state.activeIndex = Math.min(index, state.files.length - 1);
      selectItem(state.activeIndex, true, true);
    }
    renderAll();
  }

  function selectItem(index, force = false, skipDraftSave = false) {
    if (index < 0 || index >= state.files.length) return;
    if (!force && state.activeIndex === index) return;
    if (!skipDraftSave) saveActiveDraft();
    state.activeIndex = index;
    state.zoom = 1;
    const item = getActiveItem();
    const version = ++state.loadVersion;
    const preview = byId('previewImage');
    preview.alt = item.file.name;
    preview.src = item.url;
    preview.onload = () => {
      if (version !== state.loadVersion || getActiveItem() !== item) return;
      item.dimensions = { width: preview.naturalWidth, height: preview.naturalHeight };
      renderActiveImage();
      renderOverview();
      renderQueue();
    };
    renderAll();
    ensureItemLoaded(item).then(() => {
      if (version !== state.loadVersion || getActiveItem() !== item) return;
      renderAll();
    }).catch(() => {
      if (version !== state.loadVersion || getActiveItem() !== item) return;
      toast(t('metadataReadError'), 'info');
      renderAll();
    });
  }

  async function ensureItemLoaded(item) {
    if (item.tags !== null) return item;
    item.status = 'loading';
    let tags = {};
    try {
      const buffer = await item.file.arrayBuffer();
      if (window.ExifReader?.load) tags = ExifReader.load(buffer) || {};
    } catch {
      tags = {};
    }
    item.tags = tags;
    item.orientation = readOrientation(tags);
    item.draft = createDraft(tags);
    item.status = 'loaded';
    return item;
  }

  function valueFromTag(tags, key) {
    const tag = tags?.[key];
    if (tag === undefined || tag === null) return '';
    const value = tag.description ?? tag.value ?? tag;
    if (Array.isArray(value)) return value.map(rationalToNumber).join(', ');
    if (typeof value === 'object') {
      if ('value' in value) return valueFromTag({ temp: value.value }, 'temp');
      return String(value);
    }
    return String(value);
  }

  function rawValueFromTag(tags, key) {
    const tag = tags?.[key];
    if (tag === undefined || tag === null) return null;
    return tag.value ?? tag.description ?? tag;
  }

  function rationalToNumber(value) {
    if (typeof value === 'number') return value;
    if (typeof value === 'string') return Number(value.replace(',', '.')) || 0;
    if (Array.isArray(value) && value.length >= 2) return Number(value[0]) / (Number(value[1]) || 1);
    if (value && typeof value === 'object') {
      if ('numerator' in value && 'denominator' in value) return Number(value.numerator) / (Number(value.denominator) || 1);
      if ('value' in value) return rationalToNumber(value.value);
    }
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  function readOrientation(tags) {
    const raw = rawValueFromTag(tags, 'Orientation');
    const parsed = Number(Array.isArray(raw) ? raw[0] : String(raw ?? '').match(/\d+/)?.[0]);
    return Number.isInteger(parsed) && parsed >= 1 && parsed <= 8 ? parsed : 1;
  }

  function dateToLocal(value) {
    const text = String(value || '');
    const matches = text.match(/(\d{4})[:\-](\d{2})[:\-](\d{2})[ T](\d{2}):(\d{2})/);
    return matches ? `${matches[1]}-${matches[2]}-${matches[3]}T${matches[4]}:${matches[5]}` : '';
  }

  function rationalGpsToDecimal(value, reference) {
    if (value === null || value === undefined || value === '') return NaN;
    if (typeof value === 'number') return value;
    if (typeof value === 'string') {
      const numeric = value.match(/-?\d+(?:[.,]\d+)?/g)?.map((part) => Number(part.replace(',', '.')));
      if (!numeric?.length) return NaN;
      let decimal = Math.abs(numeric[0]) + (numeric[1] || 0) / 60 + (numeric[2] || 0) / 3600;
      if (/^[\s-]/.test(value) || /[SW]/i.test(value) || /[SW]/i.test(String(reference))) decimal *= -1;
      return decimal;
    }
    if (Array.isArray(value)) {
      const decimal = Math.abs(rationalToNumber(value[0])) + rationalToNumber(value[1]) / 60 + rationalToNumber(value[2]) / 3600;
      return /[SW]/i.test(String(reference || '')) ? -decimal : decimal;
    }
    if (typeof value === 'object') return rationalGpsToDecimal(value.value ?? value.description, reference);
    return NaN;
  }

  function getGps(tags) {
    const latRaw = rawValueFromTag(tags, 'GPSLatitude');
    const lonRaw = rawValueFromTag(tags, 'GPSLongitude');
    const latRef = rawValueFromTag(tags, 'GPSLatitudeRef');
    const lonRef = rawValueFromTag(tags, 'GPSLongitudeRef');
    const latitude = rationalGpsToDecimal(latRaw, latRef);
    const longitude = rationalGpsToDecimal(lonRaw, lonRef);
    return { latitude, longitude, valid: Number.isFinite(latitude) && Number.isFinite(longitude) };
  }

  function createDraft(tags) {
    const gps = getGps(tags);
    const values = {
      date: dateToLocal(valueFromTag(tags, 'DateTimeOriginal') || valueFromTag(tags, 'DateTime')),
      artist: valueFromTag(tags, 'Artist'),
      copyright: valueFromTag(tags, 'Copyright'),
      make: valueFromTag(tags, 'Make'),
      model: valueFromTag(tags, 'Model'),
      orientation: rawValueFromTag(tags, 'Orientation') ? String(readOrientation(tags)) : '',
      latitude: gps.valid ? gps.latitude.toFixed(6) : '',
      longitude: gps.valid ? gps.longitude.toFixed(6) : ''
    };
    return { base: clone(values), values: clone(values) };
  }

  function getDraft(item = getActiveItem()) {
    if (!item) return null;
    if (!item.draft) item.draft = createDraft(item.tags || {});
    return item.draft;
  }

  function changedDraftFields(item) {
    const draft = getDraft(item);
    const changed = {};
    if (!draft) return changed;
    for (const key of DRAFT_KEYS) changed[key] = String(draft.values[key] ?? '') !== String(draft.base[key] ?? '');
    return changed;
  }

  function saveActiveDraft() {
    const item = getActiveItem();
    const draft = getDraft(item);
    if (!draft) return;
    $$('[data-draft-field]').forEach((field) => { draft.values[field.dataset.draftField] = field.value; });
  }

  function fillDraftInputs() {
    const draft = getDraft();
    const enabled = Boolean(draft);
    $$('[data-draft-field]').forEach((field) => {
      field.disabled = !enabled;
      field.value = enabled ? (draft.values[field.dataset.draftField] ?? '') : '';
    });
    renderMetadataCapability();
  }

  function renderMetadataCapability() {
    const badge = byId('metadataCapability');
    const item = getActiveItem();
    const directWritable = item && (isJpeg(getFileMime(item.file)) || byId('outputFormat').value === 'image/jpeg');
    badge.textContent = directWritable ? 'JPEG' : 'RENDER';
    badge.classList.toggle('is-enabled', Boolean(directWritable));
  }

  function renderActiveImage() {
    const item = getActiveItem();
    const hasImage = Boolean(item);
    byId('emptyState').hidden = hasImage;
    byId('imageCanvas').hidden = !hasImage;
    byId('imageBadges').hidden = !hasImage;
    byId('quickActions').hidden = !hasImage;
    byId('activeFileActions').hidden = !hasImage;
    byId('previewImage').hidden = !hasImage;
    if (!hasImage) {
      byId('imageTitle').textContent = t('readyTitle');
      return;
    }
    byId('imageTitle').textContent = cleanFilename(item.file.name);
    byId('fileTypeBadge').textContent = getFileMime(item.file).replace('image/', '').toUpperCase() || 'IMAGE';
    byId('imageDimensionsBadge').textContent = item.dimensions ? `${item.dimensions.width} × ${item.dimensions.height}` : '…';
    byId('fileSizeBadge').textContent = formatBytes(item.file.size);
    renderPreviewAdjustments();
  }

  function renderPreviewAdjustments() {
    const preview = byId('previewImage');
    const item = getActiveItem();
    const settings = collectExportSettings();
    preview.style.filter = `brightness(${settings.brightness}) contrast(${settings.contrast}) saturate(${settings.saturation}) hue-rotate(${settings.hue}deg)`;
    preview.style.transform = `scale(${state.zoom})`;
    const hasChanges = hasPixelChanges(settings, item);
    byId('beforeAfter').hidden = !item || !hasChanges;
  }

  function hasPixelChanges(settings, item) {
    const orientationNeedsPixelFix = Boolean(settings.normalizeOrientation && item?.orientation && item.orientation !== 1);
    return settings.outputFormat !== 'original'
      || Number(settings.maxWidth) > 0
      || Number(settings.maxHeight) > 0
      || settings.qrEnabled
      || orientationNeedsPixelFix
      || settings.brightness !== 1
      || settings.contrast !== 1
      || settings.saturation !== 1
      || settings.hue !== 0;
  }

  function renderOverview() {
    const item = getActiveItem();
    byId('overviewEmpty').hidden = Boolean(item);
    byId('overviewContent').hidden = !item;
    byId('locationOverview').hidden = !item;
    if (!item) {
      renderLocationOverview();
      return;
    }
    const tags = item.tags || {};
    const gps = getGps(tags);
    const hasCamera = Boolean(valueFromTag(tags, 'Make') || valueFromTag(tags, 'Model') || valueFromTag(tags, 'LensModel'));
    const hasAuthor = Boolean(valueFromTag(tags, 'Artist') || valueFromTag(tags, 'Copyright'));
    const hasTime = Boolean(valueFromTag(tags, 'DateTimeOriginal') || valueFromTag(tags, 'DateTime'));
    const riskCount = [gps.valid, hasCamera, hasAuthor, hasTime].filter(Boolean).length;
    const score = Math.max(0, 100 - (gps.valid ? 38 : 0) - (hasCamera ? 19 : 0) - (hasAuthor ? 15 : 0) - (hasTime ? 10 : 0));
    const privacyCard = byId('privacyCard');
    privacyCard.classList.toggle('is-safe', riskCount === 0);
    privacyCard.classList.toggle('is-warn', riskCount > 0);
    byId('privacyScore').textContent = `${score}`;
    byId('privacyHeadline').textContent = riskCount ? t('privacyAlertTitle') : t('privacySafeTitle');
    byId('privacyDescription').textContent = riskCount ? t('privacyAlertDesc') : t('privacySafeDesc');
    const signals = byId('privacySignals');
    signals.replaceChildren();
    const signalData = [
      [t('signalLocation'), gps.valid],
      [t('signalCamera'), hasCamera],
      [t('signalAuthor'), hasAuthor],
      [t('signalTime'), hasTime]
    ];
    if (!riskCount) signalData.splice(0, signalData.length, [t('signalNone'), false, true]);
    signalData.forEach(([label, hasData, safe]) => {
      const chip = document.createElement('span');
      chip.className = `signal${hasData ? ' has-data' : ''}${safe ? ' safe' : ''}`;
      chip.textContent = `${hasData ? '●' : '○'} ${label}`;
      signals.appendChild(chip);
    });
    const camera = [valueFromTag(tags, 'Make'), valueFromTag(tags, 'Model')].filter(Boolean).join(' ') || '—';
    const capture = valueFromTag(tags, 'DateTimeOriginal') || valueFromTag(tags, 'DateTime') || '—';
    const factData = [
      [t('factFile'), cleanFilename(item.file.name)],
      [t('factDimensions'), item.dimensions ? `${item.dimensions.width} × ${item.dimensions.height}` : '—'],
      [t('factSize'), formatBytes(item.file.size)],
      [t('factCapture'), capture],
      [t('factCamera'), camera],
      [t('factLocation'), gps.valid ? `${gps.latitude.toFixed(5)}, ${gps.longitude.toFixed(5)}` : '—']
    ];
    const facts = byId('factList');
    facts.replaceChildren();
    factData.forEach(([label, value]) => {
      const row = document.createElement('div');
      const key = document.createElement('dt');
      const data = document.createElement('dd');
      key.textContent = label;
      data.textContent = value;
      row.append(key, data);
      facts.appendChild(row);
    });
    const settings = collectExportSettings();
    const policyText = settings.policy === 'clean' ? t('cleanSummary') : settings.policy === 'preserve' ? t('preserveSummary') : t('selectiveSummary');
    const pipelineText = willUseLosslessJpegPath(item, settings) ? t('losslessSummary') : hasPixelChanges(settings, item) || settings.policy !== 'preserve' ? t('reencodeSummary') : '';
    byId('exportSummary').textContent = [policyText, pipelineText].filter(Boolean).join(' ');
    renderLocationOverview();
  }

  function metadataGroupForKey(key) {
    if (/GPS|Location|Geo/i.test(key)) return 'metadataGroupLocation';
    if (/Artist|Copyright|Creator|Rights|Owner/i.test(key)) return 'metadataGroupRights';
    if (/Make|Model|Lens|Serial|Software|Maker|Firmware/i.test(key)) return 'metadataGroupDevice';
    if (/Date|Time|Exposure|Aperture|FNumber|ISO|Focal|Flash|Shutter|WhiteBalance/i.test(key)) return 'metadataGroupCapture';
    if (/Width|Height|Resolution|Color|Compression|File|Pixel|Bits|Profile/i.test(key)) return 'metadataGroupTechnical';
    return 'metadataGroupOther';
  }

  function renderMetadata() {
    const list = byId('metadataList');
    const item = getActiveItem();
    const query = byId('metadataSearch').value.trim().toLocaleLowerCase(state.language);
    list.replaceChildren();
    if (!item || item.tags === null) {
      const empty = document.createElement('p');
      empty.className = 'metadata-empty';
      empty.textContent = item ? t('loading') : t('noMetadata');
      list.appendChild(empty);
      return;
    }
    const groups = new Map();
    for (const [key, value] of Object.entries(item.tags || {})) {
      const display = valueFromTag({ temp: value }, 'temp');
      if (query && !`${key} ${display}`.toLocaleLowerCase(state.language).includes(query)) continue;
      const group = metadataGroupForKey(key);
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push([key, display]);
    }
    if (!groups.size) {
      const empty = document.createElement('p');
      empty.className = 'metadata-empty';
      empty.textContent = t('noMetadata');
      list.appendChild(empty);
      return;
    }
    const order = ['metadataGroupCapture', 'metadataGroupDevice', 'metadataGroupLocation', 'metadataGroupRights', 'metadataGroupTechnical', 'metadataGroupOther'];
    order.forEach((groupKey) => {
      const entries = groups.get(groupKey);
      if (!entries?.length) return;
      const group = document.createElement('details');
      group.className = 'metadata-group';
      group.open = Boolean(query) || groupKey === 'metadataGroupCapture';
      const summary = document.createElement('summary');
      const title = document.createElement('span');
      title.textContent = t(groupKey);
      const count = document.createElement('span');
      count.className = 'count';
      count.textContent = String(entries.length);
      summary.append(title, count);
      const entriesList = document.createElement('dl');
      entriesList.className = 'metadata-entries';
      entries.sort(([a], [b]) => a.localeCompare(b)).forEach(([key, value]) => {
        const row = document.createElement('div');
        row.className = 'metadata-entry';
        const term = document.createElement('dt');
        const data = document.createElement('dd');
        term.textContent = key;
        data.textContent = value || '—';
        row.append(term, data);
        entriesList.appendChild(row);
      });
      group.append(summary, entriesList);
      list.appendChild(group);
    });
  }

  function exportMetadataText() {
    const item = getActiveItem();
    if (!item?.tags) return '';
    return Object.entries(item.tags).map(([key, value]) => `${key}: ${valueFromTag({ temp: value }, 'temp')}`).join('\n');
  }

  async function copyMetadata() {
    const text = exportMetadataText();
    if (!text) { toast(t('noMetadata'), 'info'); return; }
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(text);
      else {
        const area = document.createElement('textarea');
        area.value = text;
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        area.remove();
      }
      toast(t('metadataCopied'), 'success');
    } catch {
      toast(t('copyFailed'), 'error');
    }
  }

  function renderQueue() {
    const list = byId('queueList');
    const count = state.files.length;
    byId('queueCount').textContent = String(count);
    byId('fileCount').textContent = String(count);
    byId('clearQueue').disabled = !count || state.processing;
    byId('batchExport').disabled = !count || state.processing;
    list.replaceChildren();
    if (!count) {
      const empty = document.createElement('p');
      empty.className = 'queue-empty';
      empty.textContent = t('queueEmpty');
      list.appendChild(empty);
      return;
    }
    state.files.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = `queue-item${index === state.activeIndex ? ' is-active' : ''}`;
      const select = document.createElement('button');
      select.type = 'button';
      select.className = 'queue-select';
      select.title = item.file.name;
      select.setAttribute('aria-label', `${t('image')} ${index + 1}: ${cleanFilename(item.file.name)}`);
      select.addEventListener('click', () => selectItem(index));
      const thumbnail = document.createElement('span');
      thumbnail.className = 'queue-thumbnail';
      const image = document.createElement('img');
      image.src = item.url;
      image.alt = '';
      thumbnail.appendChild(image);
      const copy = document.createElement('span');
      copy.className = 'queue-file-copy';
      const name = document.createElement('strong');
      name.textContent = cleanFilename(item.file.name);
      const details = document.createElement('small');
      details.textContent = `${getFileMime(item.file).replace('image/', '').toUpperCase()} · ${formatBytes(item.file.size)}`;
      copy.append(name, details);
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'queue-remove';
      remove.setAttribute('aria-label', t('deleteImage'));
      remove.textContent = '×';
      const removeHandler = (event) => { event.preventDefault(); event.stopPropagation(); removeFile(index); };
      remove.addEventListener('click', removeHandler);
      select.append(thumbnail, copy);
      card.append(select, remove);
      if (item.exportStatus) {
        const status = document.createElement('span');
        status.className = 'queue-status';
        status.textContent = item.exportStatus;
        card.appendChild(status);
      }
      list.appendChild(card);
    });
  }

  function renderFooter() {
    const item = getActiveItem();
    const button = byId('primaryExport');
    button.disabled = !item || state.processing;
    if (!item) byId('exportHint').textContent = t('selectImageFirst');
    else if (state.processing) byId('exportHint').textContent = t('exportWorking');
    else byId('exportHint').textContent = `${t('exportReady')} ${t('originalDownload')}`;
  }

  function renderAll() {
    renderActiveImage();
    renderOverview();
    renderMetadata();
    fillDraftInputs();
    renderQueue();
    renderFooter();
  }

  function setActiveTab(tab) {
    const tabs = ['overview', 'metadata', 'edit', 'export'];
    if (!tabs.includes(tab)) return;
    state.activeTab = tab;
    $$('.tab-button').forEach((button) => {
      const active = button.dataset.tab === tab;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
    });
    $$('.tab-panel').forEach((panel) => {
      const active = panel.dataset.panel === tab;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
    if (tab === 'overview') window.setTimeout(() => state.map?.resize(), 60);
  }

  function moveTabFocus(event) {
    const tabs = $$('.tab-button');
    const current = tabs.indexOf(event.currentTarget);
    if (current < 0) return;
    const previous = event.key === 'ArrowLeft' || event.key === 'ArrowUp';
    const next = event.key === 'ArrowRight' || event.key === 'ArrowDown';
    const boundary = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : null;
    if (!previous && !next && boundary === null) return;
    event.preventDefault();
    const target = tabs[boundary ?? (current + (next ? 1 : -1) + tabs.length) % tabs.length];
    setActiveTab(target.dataset.tab);
    target.focus();
  }

  function validateCoordinate(latitude, longitude) {
    return Number.isFinite(latitude) && Number.isFinite(longitude) && latitude >= -90 && latitude <= 90 && longitude >= -180 && longitude <= 180;
  }

  function updateDraftFromInputs() {
    saveActiveDraft();
    renderOverview();
    setMapFromDraft();
  }

  function clearLocation() {
    const draft = getDraft();
    if (!draft) return;
    draft.values.latitude = '';
    draft.values.longitude = '';
    byId('latitude').value = '';
    byId('longitude').value = '';
    byId('removeGps').checked = true;
    onExportSettingsChange();
    updateDraftFromInputs();
    toast(t('locationCleared'), 'success');
  }

  function getDraftCoordinates(item = getActiveItem()) {
    const draft = getDraft(item);
    if (!draft) return null;
    const latitude = Number(draft.values.latitude);
    const longitude = Number(draft.values.longitude);
    return validateCoordinate(latitude, longitude) ? { latitude, longitude } : null;
  }

  function isGpsRemovedOnExport(settings = collectExportSettings()) {
    return settings.policy === 'clean' || (settings.policy === 'selective' && settings.removeGps);
  }

  function renderLocationOverview() {
    const item = getActiveItem();
    const section = byId('locationOverview');
    const mapCard = byId('overviewMapCard');
    const note = byId('locationMapNote');
    const toggle = byId('autoShowLocationMap');
    const summary = byId('locationSummary');
    const summaryText = byId('locationSummaryText');
    const exportStatus = byId('locationExportStatus');
    if (!item) {
      section.hidden = true;
      mapCard.hidden = true;
      note.hidden = true;
      destroyMap();
      return;
    }
    section.hidden = false;
    const coordinates = getDraftCoordinates(item);
    toggle.checked = state.autoShowLocationMap;
    toggle.disabled = !coordinates;
    summary.classList.toggle('is-empty', !coordinates);
    exportStatus.hidden = !coordinates;
    if (!coordinates) {
      summaryText.textContent = t('locationNoData');
      mapCard.hidden = true;
      note.hidden = true;
      destroyMap();
      return;
    }
    summaryText.textContent = t('locationCoordinates', {
      lat: coordinates.latitude.toFixed(5),
      lon: coordinates.longitude.toFixed(5)
    });
    const gpsRemoved = isGpsRemovedOnExport();
    exportStatus.textContent = gpsRemoved ? t('locationExportRemoved') : t('locationExportKept');
    exportStatus.classList.toggle('is-removing', gpsRemoved);
    mapCard.hidden = !state.autoShowLocationMap;
    note.hidden = false;
    note.textContent = state.autoShowLocationMap ? t('mapOnlineInfo') : `${t('mapHidden')} ${t('mapOnlineInfo')}`;
    if (!state.autoShowLocationMap) {
      destroyMap();
      return;
    }
    ensureMapLibre(coordinates);
  }

  function setAutoShowLocationMap(enabled) {
    state.autoShowLocationMap = Boolean(enabled);
    safeStorageSet(`${APP_STORAGE}auto-show-location-map`, String(state.autoShowLocationMap));
    renderLocationOverview();
  }

  function loadMapLibre() {
    if (window.maplibregl) return Promise.resolve(window.maplibregl);
    if (state.mapLibrePromise) return state.mapLibrePromise;
    state.mapLibrePromise = new Promise((resolve, reject) => {
      if (!byId('maplibre-styles')) {
        const css = document.createElement('link');
        css.id = 'maplibre-styles';
        css.rel = 'stylesheet';
        css.href = 'https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.css';
        css.crossOrigin = '';
        document.head.appendChild(css);
      }
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.js';
      script.crossOrigin = '';
      script.onload = () => window.maplibregl ? resolve(window.maplibregl) : reject(new Error('MapLibre missing'));
      script.onerror = () => reject(new Error('MapLibre load failed'));
      document.head.appendChild(script);
    });
    return state.mapLibrePromise;
  }

  async function ensureMapLibre(coordinates) {
    if (!state.autoShowLocationMap || !coordinates || !getActiveItem()) return;
    try {
      const maplibregl = await loadMapLibre();
      const currentCoordinates = getDraftCoordinates();
      if (!state.autoShowLocationMap || !currentCoordinates) return;
      if (!state.map) {
        const holder = byId('map');
        holder.replaceChildren();
        state.map = new maplibregl.Map({
          container: holder,
          style: 'https://demotiles.maplibre.org/style.json',
          center: [currentCoordinates.longitude, currentCoordinates.latitude],
          zoom: 13,
          attributionControl: true
        });
        state.map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
        state.map.on('click', (event) => updateLocationFromMap(event.lngLat.lat, event.lngLat.lng));
        state.map.on('load', () => {
          const latestCoordinates = getDraftCoordinates();
          if (latestCoordinates) setMapMarker(latestCoordinates.latitude, latestCoordinates.longitude, false);
          state.map?.resize();
        });
      } else {
        setMapMarker(currentCoordinates.latitude, currentCoordinates.longitude, true);
        window.setTimeout(() => state.map?.resize(), 0);
      }
    } catch (error) {
      console.warn('MapLibre failed to load', error);
      toast(t('mapUnavailable'), 'error');
    }
  }

  function destroyMap() {
    if (state.map) state.map.remove();
    state.map = null;
    state.mapMarker = null;
  }

  function updateLocationFromMap(latitude, longitude) {
    const draft = getDraft();
    if (!draft) return;
    draft.values.latitude = Number(latitude).toFixed(6);
    draft.values.longitude = Number(longitude).toFixed(6);
    byId('latitude').value = draft.values.latitude;
    byId('longitude').value = draft.values.longitude;
    setMapMarker(latitude, longitude, false);
    renderOverview();
  }

  function setMapMarker(latitude, longitude, center = true) {
    if (!state.map || !window.maplibregl || !validateCoordinate(Number(latitude), Number(longitude))) return;
    if (!state.map.loaded()) {
      state.map.once('load', () => setMapMarker(latitude, longitude, center));
      return;
    }
    const point = [Number(longitude), Number(latitude)];
    if (!state.mapMarker) {
      state.mapMarker = new window.maplibregl.Marker({ color: '#8ca7ff', draggable: true })
        .setLngLat(point)
        .addTo(state.map);
      state.mapMarker.on('dragend', () => {
        const pointAfterDrag = state.mapMarker.getLngLat();
        updateLocationFromMap(pointAfterDrag.lat, pointAfterDrag.lng);
      });
    } else state.mapMarker.setLngLat(point);
    if (center) state.map.easeTo({ center: point, zoom: Math.max(state.map.getZoom(), 13), duration: 260, essential: true });
  }

  function setMapFromDraft() {
    const coordinates = getDraftCoordinates();
    if (!coordinates) {
      state.mapMarker?.remove();
      state.mapMarker = null;
      return;
    }
    setMapMarker(coordinates.latitude, coordinates.longitude, false);
  }

  function goToLocationOverview() {
    setActiveTab('overview');
    window.setTimeout(() => byId('locationOverview')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 0);
  }

  function resetAdjustments() {
    for (const [key, value] of Object.entries({ brightness: 1, contrast: 1, saturation: 1, hue: 0 })) byId(key).value = value;
    onExportSettingsChange();
    toast(t('adjustmentsReset'), 'success');
  }

  function willUseLosslessJpegPath(item, settings) {
    if (!item || !isJpeg(getFileMime(item.file))) return false;
    if (settings.outputFormat !== 'original' && settings.outputFormat !== 'image/jpeg') return false;
    return !hasPixelChanges(settings, item);
  }

  function getOutputMime(item, settings) {
    return settings.outputFormat === 'original' ? getFileMime(item.file) : settings.outputFormat;
  }

  function changedAnything(item) {
    return Object.values(changedDraftFields(item)).some(Boolean);
  }

  function metadataNeedsChange(item, settings) {
    if (settings.policy === 'clean') return true;
    if (changedAnything(item)) return true;
    return settings.policy === 'selective' && (settings.removeGps || settings.removeMaker || settings.removeThumbnail || settings.removeOrientation);
  }

  function needsCanvas(item, settings) {
    if (hasPixelChanges(settings, item)) return true;
    const outputMime = getOutputMime(item, settings);
    if (outputMime !== getFileMime(item.file)) return true;
    if (metadataNeedsChange(item, settings) && !isJpeg(getFileMime(item.file))) return true;
    return false;
  }

  function makeOutputName(item, mime, settings) {
    const cleanPreserve = settings.policy === 'preserve' && !hasPixelChanges(settings, item) && !changedAnything(item);
    const suffix = cleanPreserve ? t('exportNameOriginal') : settings.policy === 'clean' ? t('exportNameClean') : t('exportNameEdited');
    return `${filenameBase(item.file.name)}-${suffix}.${extensionForMime(mime, item.file.name)}`;
  }

  function dmsRational(decimal) {
    const absolute = Math.abs(Number(decimal));
    const degrees = Math.floor(absolute);
    const minutesDecimal = (absolute - degrees) * 60;
    const minutes = Math.floor(minutesDecimal);
    const seconds = Math.round((minutesDecimal - minutes) * 60 * 10_000);
    return [[degrees, 1], [minutes, 1], [seconds, 10_000]];
  }

  function toExifDate(value) {
    const match = String(value || '').match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
    return match ? `${match[1]}:${match[2]}:${match[3]} ${match[4]}:${match[5]}:00` : '';
  }

  function blankExif() {
    return { '0th': {}, Exif: {}, GPS: {}, Interop: {}, '1st': {}, thumbnail: null };
  }

  function removeExifField(bucket, field) {
    if (bucket && field !== undefined) delete bucket[field];
  }

  function applySelectiveRemoval(exif, settings) {
    exif['0th'] ||= {};
    exif.Exif ||= {};
    exif.GPS ||= {};
    exif['1st'] ||= {};
    if (settings.removeGps) exif.GPS = {};
    if (settings.removeThumbnail) {
      exif.thumbnail = null;
      exif['1st'] = {};
    }
    if (settings.removeMaker && window.piexif?.ExifIFD) removeExifField(exif.Exif, piexif.ExifIFD.MakerNote);
    if (settings.removeOrientation && window.piexif?.ImageIFD) removeExifField(exif['0th'], piexif.ImageIFD.Orientation);
    return exif;
  }

  function updateStringTag(bucket, field, value) {
    if (value) bucket[field] = value;
    else removeExifField(bucket, field);
  }

  function applyDraftChanges(exif, item, forceNormalizedOrientation = false) {
    const draft = getDraft(item);
    const changes = changedDraftFields(item);
    if (!draft || !window.piexif) return exif;
    exif['0th'] ||= {};
    exif.Exif ||= {};
    exif.GPS ||= {};
    const values = draft.values;
    if (changes.date) {
      const date = toExifDate(values.date);
      updateStringTag(exif.Exif, piexif.ExifIFD.DateTimeOriginal, date);
      updateStringTag(exif.Exif, piexif.ExifIFD.DateTimeDigitized, date);
      updateStringTag(exif['0th'], piexif.ImageIFD.DateTime, date);
    }
    if (changes.artist) updateStringTag(exif['0th'], piexif.ImageIFD.Artist, values.artist);
    if (changes.copyright) updateStringTag(exif['0th'], piexif.ImageIFD.Copyright, values.copyright);
    if (changes.make) updateStringTag(exif['0th'], piexif.ImageIFD.Make, values.make);
    if (changes.model) updateStringTag(exif['0th'], piexif.ImageIFD.Model, values.model);
    if (changes.orientation) {
      const orientation = Number(values.orientation);
      if (orientation >= 1 && orientation <= 8) exif['0th'][piexif.ImageIFD.Orientation] = orientation;
      else removeExifField(exif['0th'], piexif.ImageIFD.Orientation);
    }
    if (changes.latitude || changes.longitude) {
      const latitude = Number(values.latitude);
      const longitude = Number(values.longitude);
      if (validateCoordinate(latitude, longitude)) {
        exif.GPS[piexif.GPSIFD.GPSLatitudeRef] = latitude >= 0 ? 'N' : 'S';
        exif.GPS[piexif.GPSIFD.GPSLongitudeRef] = longitude >= 0 ? 'E' : 'W';
        exif.GPS[piexif.GPSIFD.GPSLatitude] = dmsRational(latitude);
        exif.GPS[piexif.GPSIFD.GPSLongitude] = dmsRational(longitude);
      } else {
        removeExifField(exif.GPS, piexif.GPSIFD.GPSLatitudeRef);
        removeExifField(exif.GPS, piexif.GPSIFD.GPSLongitudeRef);
        removeExifField(exif.GPS, piexif.GPSIFD.GPSLatitude);
        removeExifField(exif.GPS, piexif.GPSIFD.GPSLongitude);
      }
    }
    if (forceNormalizedOrientation) exif['0th'][piexif.ImageIFD.Orientation] = 1;
    return exif;
  }

  function patchJpegMetadata(dataUrl, item, settings, { normalizePixels = false } = {}) {
    if (!window.piexif) throw new Error('piexif is unavailable');
    if (settings.policy === 'clean') return piexif.remove(dataUrl);
    let exif;
    try { exif = piexif.load(dataUrl); } catch { exif = blankExif(); }
    if (settings.policy === 'selective') applySelectiveRemoval(exif, settings);
    applyDraftChanges(exif, item, normalizePixels);
    if (normalizePixels) {
      exif.thumbnail = null;
      exif['1st'] = {};
    }
    return piexif.insert(piexif.dump(exif), dataUrl);
  }

  function concatenateByteParts(parts) {
    const length = parts.reduce((total, part) => total + part.length, 0);
    const output = new Uint8Array(length);
    let offset = 0;
    parts.forEach((part) => { output.set(part, offset); offset += part.length; });
    return output;
  }

  /**
   * Removes JPEG metadata segments without decoding or recompressing pixels.
   * APP0 (JFIF) and APP14 (Adobe colour transform) stay intact because decoders
   * may rely on them; EXIF/XMP/IPTC/ICC/other APP payloads and comments go.
   */
  function stripJpegMetadataBytes(bytes) {
    if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return bytes;
    const kept = [bytes.slice(0, 2)];
    let cursor = 2;
    while (cursor < bytes.length) {
      if (bytes[cursor] !== 0xff) {
        kept.push(bytes.slice(cursor));
        break;
      }
      const markerStart = cursor;
      while (cursor < bytes.length && bytes[cursor] === 0xff) cursor += 1;
      if (cursor >= bytes.length) { kept.push(bytes.slice(markerStart)); break; }
      const marker = bytes[cursor++];
      if (marker === 0xd9 || marker === 0xda) {
        kept.push(bytes.slice(markerStart));
        break;
      }
      // Standalone markers (TEM and restart markers) have no length payload.
      if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
        kept.push(bytes.slice(markerStart, cursor));
        continue;
      }
      if (cursor + 1 >= bytes.length) { kept.push(bytes.slice(markerStart)); break; }
      const segmentLength = (bytes[cursor] << 8) | bytes[cursor + 1];
      const segmentEnd = cursor + segmentLength;
      if (segmentLength < 2 || segmentEnd > bytes.length) { kept.push(bytes.slice(markerStart)); break; }
      const isApplicationSegment = marker >= 0xe1 && marker <= 0xef;
      const stripSegment = marker === 0xfe || (isApplicationSegment && marker !== 0xee);
      if (!stripSegment) kept.push(bytes.slice(markerStart, segmentEnd));
      cursor = segmentEnd;
    }
    return concatenateByteParts(kept);
  }

  async function stripJpegMetadataLosslessly(file) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    return new Blob([stripJpegMetadataBytes(bytes)], { type: 'image/jpeg' });
  }

  async function decodeImageForCanvas(file) {
    if (window.createImageBitmap) {
      try {
        const bitmap = await createImageBitmap(file, { imageOrientation: 'none' });
        return { source: bitmap, width: bitmap.width, height: bitmap.height, dispose: () => bitmap.close?.() };
      } catch { /* Safari/format fallback below */ }
    }
    const sourceUrl = URL.createObjectURL(file);
    const image = new Image();
    try {
      await new Promise((resolve, reject) => { image.onload = resolve; image.onerror = reject; image.src = sourceUrl; });
      return { source: image, width: image.naturalWidth, height: image.naturalHeight, dispose: () => URL.revokeObjectURL(sourceUrl) };
    } catch (error) {
      URL.revokeObjectURL(sourceUrl);
      throw error;
    }
  }

  function outputDimensions(width, height, settings) {
    const maxWidth = Math.max(0, Number(settings.maxWidth) || 0);
    const maxHeight = Math.max(0, Number(settings.maxHeight) || 0);
    if (!maxWidth && !maxHeight) return { width, height };
    const ratio = Math.min(maxWidth ? maxWidth / width : Infinity, maxHeight ? maxHeight / height : Infinity, 1);
    return { width: Math.max(1, Math.round(width * ratio)), height: Math.max(1, Math.round(height * ratio)) };
  }

  function orientCanvasContext(context, orientation, sourceWidth, sourceHeight) {
    switch (orientation) {
      case 2: context.transform(-1, 0, 0, 1, sourceWidth, 0); break;
      case 3: context.transform(-1, 0, 0, -1, sourceWidth, sourceHeight); break;
      case 4: context.transform(1, 0, 0, -1, 0, sourceHeight); break;
      case 5: context.transform(0, 1, 1, 0, 0, 0); break;
      case 6: context.transform(0, 1, -1, 0, sourceHeight, 0); break;
      case 7: context.transform(0, -1, -1, 0, sourceHeight, sourceWidth); break;
      case 8: context.transform(0, -1, 1, 0, 0, sourceWidth); break;
      default: break;
    }
  }

  function getAutoQrText(item) {
    const tags = item.tags || {};
    const draft = getDraft(item);
    const pairs = [
      ['Date', valueFromTag(tags, 'DateTimeOriginal') || valueFromTag(tags, 'DateTime')],
      ['Camera', [valueFromTag(tags, 'Make'), valueFromTag(tags, 'Model')].filter(Boolean).join(' ')],
      ['Lens', valueFromTag(tags, 'LensModel')],
      ['ISO', valueFromTag(tags, 'PhotographicSensitivity') || valueFromTag(tags, 'ISOSpeedRatings')],
      ['GPS', draft?.values.latitude && draft?.values.longitude ? `${draft.values.latitude},${draft.values.longitude}` : '']
    ];
    return pairs.filter(([, value]) => value).map(([key, value]) => `${key}: ${value}`).join('\n');
  }

  async function drawQr(context, width, height, item, settings) {
    if (!settings.qrEnabled) return;
    const text = settings.qrMode === 'auto' ? getAutoQrText(item) : settings.qrText.trim();
    if (!text) throw new Error('missing-qr-text');
    if (!window.QRCode?.toCanvas) throw new Error('QRCode is unavailable');
    const safeMargin = Math.min(16, Math.floor(Math.min(width, height) * .06));
    const requested = Math.round(Math.min(width, height) * (settings.qrSize / 100));
    const size = Math.max(16, Math.min(requested, Math.min(width, height) - safeMargin * 2));
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    await new Promise((resolve, reject) => QRCode.toCanvas(canvas, text, { width: size, margin: 1, errorCorrectionLevel: 'M' }, (error) => error ? reject(error) : resolve()));
    let x = safeMargin;
    let y = safeMargin;
    if (settings.qrPosition.includes('r')) x = Math.max(safeMargin, width - size - safeMargin);
    if (settings.qrPosition.includes('b')) y = Math.max(safeMargin, height - size - safeMargin);
    context.save();
    context.globalAlpha = settings.qrOpacity;
    context.drawImage(canvas, x, y, size, size);
    context.restore();
  }

  async function renderCanvas(item, settings) {
    const decoded = await decodeImageForCanvas(item.file);
    try {
      const scaled = outputDimensions(decoded.width, decoded.height, settings);
      const orientation = settings.normalizeOrientation ? item.orientation : 1;
      const swapsDimensions = [5, 6, 7, 8].includes(orientation);
      const canvas = document.createElement('canvas');
      canvas.width = swapsDimensions ? scaled.height : scaled.width;
      canvas.height = swapsDimensions ? scaled.width : scaled.height;
      if (canvas.width * canvas.height > MAX_CANVAS_PIXELS) throw new Error('image-too-large');
      const context = canvas.getContext('2d', { alpha: getOutputMime(item, settings) !== 'image/jpeg' });
      if (!context) throw new Error('Canvas unavailable');
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = 'high';
      context.save();
      orientCanvasContext(context, orientation, scaled.width, scaled.height);
      context.filter = `brightness(${settings.brightness}) contrast(${settings.contrast}) saturate(${settings.saturation}) hue-rotate(${settings.hue}deg)`;
      context.drawImage(decoded.source, 0, 0, scaled.width, scaled.height);
      context.restore();
      await drawQr(context, canvas.width, canvas.height, item, settings);
      return canvas.toDataURL(getOutputMime(item, settings), settings.quality);
    } finally {
      decoded.dispose();
    }
  }

  async function buildOutput(item, settings) {
    await ensureItemLoaded(item);
    const inputMime = getFileMime(item.file);
    const outputMime = getOutputMime(item, settings);
    const useCanvas = needsCanvas(item, settings);
    const needsPatch = metadataNeedsChange(item, settings);
    if (!useCanvas && settings.policy === 'preserve' && !changedAnything(item)) {
      return { blob: item.file, mime: inputMime, name: makeOutputName(item, inputMime, settings), reencoded: false, unchanged: true };
    }
    if (!useCanvas && isJpeg(inputMime) && isJpeg(outputMime)) {
      if (settings.policy === 'clean') {
        const cleanBlob = await stripJpegMetadataLosslessly(item.file);
        return { blob: cleanBlob, mime: 'image/jpeg', name: makeOutputName(item, 'image/jpeg', settings), reencoded: false };
      }
      const source = await readAsDataUrl(item.file);
      const result = needsPatch ? patchJpegMetadata(source, item, settings) : source;
      return { blob: dataUrlToBlob(result), mime: mimeFromDataUrl(result), name: makeOutputName(item, mimeFromDataUrl(result), settings), reencoded: false };
    }
    let rendered = await renderCanvas(item, settings);
    const renderedMime = mimeFromDataUrl(rendered);
    if (isJpeg(renderedMime) && settings.policy !== 'clean') {
      try {
        rendered = patchJpegMetadata(rendered, item, settings, { normalizePixels: Boolean(settings.normalizeOrientation && item.orientation !== 1) });
      } catch (error) {
        console.warn('Unable to embed output EXIF', error);
      }
    } else if (settings.policy !== 'clean' && (needsPatch || settings.policy === 'preserve')) {
      toast(t('metadataNotWritable'), 'info');
    }
    const finalMime = mimeFromDataUrl(rendered);
    return { blob: dataUrlToBlob(rendered), mime: finalMime, name: makeOutputName(item, finalMime, settings), reencoded: true };
  }

  function setProcessing(isProcessing) {
    state.processing = isProcessing;
    byId('primaryExport').disabled = isProcessing || !getActiveItem();
    byId('batchExport').disabled = isProcessing || !state.files.length;
    byId('clearQueue').disabled = isProcessing || !state.files.length;
    document.body.toggleAttribute('aria-busy', isProcessing);
    renderFooter();
    renderQueue();
  }

  async function exportCurrent(settingsOverride = null, cleanOnly = false) {
    const item = getActiveItem();
    if (!item || state.processing) { if (!item) toast(t('noImage'), 'info'); return; }
    saveActiveDraft();
    const current = collectExportSettings();
    const settings = settingsOverride || (cleanOnly ? {
      ...current,
      policy: 'clean',
      outputFormat: 'original',
      normalizeOrientation: false,
      maxWidth: '',
      maxHeight: '',
      qrEnabled: false,
      brightness: 1,
      contrast: 1,
      saturation: 1,
      hue: 0
    } : current);
    setProcessing(true);
    toast(t('exportStarted'), 'info');
    try {
      const output = await buildOutput(item, settings);
      downloadBlob(output.blob, output.name);
      toast(cleanOnly ? t('cleanReady') : output.unchanged ? t('originalDownload') : t('exportReady'), 'success');
    } catch (error) {
      console.error('Export failed', error);
      if (error?.message === 'missing-qr-text') toast(t('missingQrText'), 'error');
      else if (error?.message === 'image-too-large') toast(t('imageTooLarge'), 'error');
      else toast(t('exportFailed'), 'error');
    } finally {
      setProcessing(false);
    }
  }

  function nextFrame() {
    return new Promise((resolve) => requestAnimationFrame(() => resolve()));
  }

  async function exportBatch() {
    if (!state.files.length || state.processing) return;
    saveActiveDraft();
    const settings = collectExportSettings();
    if (state.files.length === 1) { await exportCurrent(settings); return; }
    if (!window.JSZip) { toast(t('exportFailed'), 'error'); return; }
    setProcessing(true);
    toast(t('batchStarted'), 'info');
    const zip = new JSZip();
    const failed = [];
    try {
      for (let index = 0; index < state.files.length; index += 1) {
        const item = state.files[index];
        item.exportStatus = `${index + 1}/${state.files.length}`;
        renderQueue();
        await nextFrame();
        try {
          const output = await buildOutput(item, settings);
          zip.file(output.name, output.blob);
          item.exportStatus = '✓';
        } catch (error) {
          console.warn('Batch item failed', item.file.name, error);
          item.exportStatus = '!';
          failed.push(item.file.name);
        }
        renderQueue();
      }
      if (!zip.files || Object.keys(zip.files).length === 0) throw new Error('No files exported');
      const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } });
      downloadBlob(blob, 'exif-studio-2.0-export.zip');
      toast(failed.length ? `${t('batchReady')} ${t('batchPartial')}` : t('batchReady'), failed.length ? 'info' : 'success');
    } catch (error) {
      console.error('Batch export failed', error);
      toast(t('exportFailed'), 'error');
    } finally {
      state.files.forEach((item) => { item.exportStatus = ''; });
      setProcessing(false);
    }
  }

  function bindEvents() {
    byId('chooseFiles').addEventListener('click', () => byId('fileInput').click());
    byId('emptyChooseFiles').addEventListener('click', (event) => { event.stopPropagation(); byId('fileInput').click(); });
    byId('fileInput').addEventListener('change', (event) => {
      if (event.target.files?.length) addFiles(event.target.files);
      event.target.value = '';
    });
    const dropZone = byId('dropZone');
    dropZone.addEventListener('dragenter', (event) => { event.preventDefault(); dropZone.classList.add('is-dragging'); });
    dropZone.addEventListener('dragover', (event) => { event.preventDefault(); dropZone.classList.add('is-dragging'); });
    dropZone.addEventListener('dragleave', (event) => { if (!dropZone.contains(event.relatedTarget)) dropZone.classList.remove('is-dragging'); });
    dropZone.addEventListener('drop', (event) => { event.preventDefault(); dropZone.classList.remove('is-dragging'); if (event.dataTransfer?.files?.length) addFiles(event.dataTransfer.files); });
    dropZone.addEventListener('keydown', (event) => { if ((event.key === 'Enter' || event.key === ' ') && !getActiveItem()) { event.preventDefault(); byId('fileInput').click(); } });
    dropZone.addEventListener('click', (event) => { if (!getActiveItem() && !event.target.closest('button')) byId('fileInput').click(); });
    byId('langSelect').addEventListener('change', (event) => applyLanguage(event.target.value));
    byId('themeToggle').addEventListener('click', () => applyTheme(state.theme === 'auto' ? 'light' : state.theme === 'light' ? 'dark' : 'auto'));
    $$('.tab-button').forEach((button) => {
      button.addEventListener('click', () => setActiveTab(button.dataset.tab));
      button.addEventListener('keydown', moveTabFocus);
    });
    byId('goToMetadata').addEventListener('click', () => setActiveTab('metadata'));
    byId('goToAllMetadata').addEventListener('click', () => setActiveTab('metadata'));
    byId('goToExport').addEventListener('click', () => setActiveTab('export'));
    byId('quickClean').addEventListener('click', () => exportCurrent(null, true));
    byId('exportActive').addEventListener('click', () => exportCurrent());
    byId('primaryExport').addEventListener('click', () => exportCurrent());
    byId('batchExport').addEventListener('click', exportBatch);
    byId('clearQueue').addEventListener('click', clearAllFiles);
    byId('metadataSearch').addEventListener('input', renderMetadata);
    byId('copyMetadata').addEventListener('click', copyMetadata);
    byId('zoomIn').addEventListener('click', () => { state.zoom = Math.min(2.5, state.zoom + .15); renderPreviewAdjustments(); });
    byId('zoomOut').addEventListener('click', () => { state.zoom = Math.max(.55, state.zoom - .15); renderPreviewAdjustments(); });
    byId('zoomReset').addEventListener('click', () => { state.zoom = 1; renderPreviewAdjustments(); });
    $$('.choice-card input').forEach((input) => input.addEventListener('change', onExportSettingsChange));
    ['removeGps', 'removeMaker', 'removeThumbnail', 'removeOrientation', 'outputFormat', 'quality', 'maxWidth', 'maxHeight', 'normalizeOrientation', 'qrEnabled', 'qrMode', 'qrPosition', 'qrText', 'qrSize', 'qrOpacity', 'brightness', 'contrast', 'saturation', 'hue'].forEach((id) => {
      byId(id).addEventListener(id.includes('Text') || id.includes('Width') || id.includes('Height') ? 'input' : 'change', onExportSettingsChange);
      if (['brightness', 'contrast', 'saturation', 'hue', 'quality', 'qrSize', 'qrOpacity'].includes(id)) byId(id).addEventListener('input', onExportSettingsChange);
    });
    $$('[data-draft-field]').forEach((field) => field.addEventListener('input', updateDraftFromInputs));
    byId('clearLocation').addEventListener('click', clearLocation);
    byId('autoShowLocationMap').addEventListener('change', (event) => setAutoShowLocationMap(event.target.checked));
    byId('editLocationFromOverview').addEventListener('click', () => {
      setActiveTab('edit');
      window.setTimeout(() => byId('latitude')?.focus(), 0);
    });
    byId('goToLocationOverview').addEventListener('click', goToLocationOverview);
    byId('resetAdjustments').addEventListener('click', resetAdjustments);
    document.addEventListener('keydown', (event) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable) return;
      if (event.key === 'ArrowLeft' && state.activeIndex > 0) selectItem(state.activeIndex - 1);
      if (event.key === 'ArrowRight' && state.activeIndex < state.files.length - 1) selectItem(state.activeIndex + 1);
    });
    window.matchMedia?.('(prefers-color-scheme: light)').addEventListener?.('change', () => { if (state.theme === 'auto') applyTheme('auto'); });
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => { /* PWA is progressive */ }));
  }

  function init() {
    initializeExportControls();
    bindEvents();
    applyTheme(state.theme);
    applyLanguage(state.language);
    renderAll();
    registerServiceWorker();
  }

  init();
})();
