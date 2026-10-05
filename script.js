'use strict';

const copyButton = document.querySelector('.copy-citation');
const copyStatus = document.querySelector('.copy-status');

copyButton?.addEventListener('click', async () => {
  const citation = document.querySelector('#bibtex').textContent.trim();
  try {
    await navigator.clipboard.writeText(citation);
    copyStatus.textContent = 'Copied.';
  } catch {
    copyStatus.textContent = 'Select the citation above to copy, or download the BibTeX file.';
  }
});
