/**
 * Converts a bundled PDF URL (including base64 data URIs from vite-plugin-singlefile)
 * into a temporary Blob URL so browsers reliably download it without blocking data: navigation.
 */
function dataUriToBlob(dataUri: string): Blob {
  const [header, base64] = dataUri.split(',');
  const mimeMatch = header.match(/data:([^;]+);base64/);
  const mime = mimeMatch ? mimeMatch[1] : 'application/pdf';
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mime });
}

export function downloadPdf(url: string, filename: string): void {
  const link = document.createElement('a');
  let objectUrl: string | null = null;

  if (url.startsWith('data:')) {
    const blob = dataUriToBlob(url);
    objectUrl = URL.createObjectURL(blob);
    link.href = objectUrl;
  } else {
    link.href = url;
  }

  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  if (objectUrl) {
    const toRevoke = objectUrl;
    window.setTimeout(() => URL.revokeObjectURL(toRevoke), 10000);
  }
}
