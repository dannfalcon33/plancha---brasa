/**
 * Client-side media & canvas frame protection for Plancha & Brasa.
 * Deters casual saving of menu photos, 2.5D builder layers, and HeroCanvas WebP frames
 * without interfering with scrolling, forms, or keyboard accessibility.
 */
export function installAssetProtection(): () => void {
  const isProtectedMedia = (target: EventTarget | null): boolean => {
    if (!(target instanceof Element)) return false;
    return Boolean(
      target.closest('img, canvas, picture, [data-protected-media]')
    );
  };

  const handleContextMenu = (e: MouseEvent) => {
    if (isProtectedMedia(e.target)) {
      e.preventDefault();
    }
  };

  const handleDragStart = (e: DragEvent) => {
    if (isProtectedMedia(e.target)) {
      e.preventDefault();
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    const key = e.key.toLowerCase();
    const hasModifier = e.ctrlKey || e.metaKey;
    if (!hasModifier) return;

    // Deter Save Page (Ctrl/Cmd+S) and View Source (Ctrl/Cmd+U)
    if (key === 's' || key === 'u') {
      e.preventDefault();
    }
  };

  // Prevent trivial canvas frame extraction via toDataURL / toBlob
  const origToDataURL = HTMLCanvasElement.prototype.toDataURL;
  const origToBlob = HTMLCanvasElement.prototype.toBlob;

  HTMLCanvasElement.prototype.toDataURL = function blockedToDataURL() {
    return '';
  };
  HTMLCanvasElement.prototype.toBlob = function blockedToBlob(callback) {
    callback?.(null);
  };

  document.addEventListener('contextmenu', handleContextMenu, { capture: true });
  document.addEventListener('dragstart', handleDragStart, { capture: true });
  window.addEventListener('keydown', handleKeyDown);

  return () => {
    document.removeEventListener('contextmenu', handleContextMenu, {
      capture: true,
    });
    document.removeEventListener('dragstart', handleDragStart, {
      capture: true,
    });
    window.removeEventListener('keydown', handleKeyDown);
    HTMLCanvasElement.prototype.toDataURL = origToDataURL;
    HTMLCanvasElement.prototype.toBlob = origToBlob;
  };
}
