/**
 * Opens the resume PDF in a new browser tab for preview.
 */
export function viewResume(fileUrl) {
  window.open(fileUrl, '_blank', 'noopener,noreferrer');
}

/**
 * Triggers a reliable cross-browser (desktop & mobile) download of the resume PDF.
 * Falls back to direct anchor download or opening in a new tab if blob fetch fails.
 */
export async function downloadResume(fileUrl, fileName = 'Resume.pdf') {
  try {
    const response = await fetch(fileUrl);
    if (!response.ok) {
      throw new Error('Failed to fetch resume PDF');
    }
    const blob = await response.blob();
    const blobUrl = window.URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
      window.URL.revokeObjectURL(blobUrl);
    }, 1000);
  } catch {
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = fileName;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
