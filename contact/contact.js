export function wireClipboard(root) {
  const feedback = root.querySelector('.feedback');
  let hideFeedback;
  for (const button of root.querySelectorAll('[data-copy]')) {
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        feedback.textContent = 'Copied!';
      } catch {
        feedback.textContent = 'Copy unavailable. Select the link to copy manually.';
      }
      clearTimeout(hideFeedback);
      feedback.classList.add('visible');
      hideFeedback = setTimeout(() => {
        feedback.classList.remove('visible');
        feedback.textContent = '';
      }, 2200);
    });
  }
}
if (document.querySelector("article.connect")) wireClipboard(document);
