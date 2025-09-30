document.addEventListener('DOMContentLoaded', () => {
  if(typeof hljs !== 'undefined') hljs.highlightAll();
});

// Navigation
document.addEventListener('DOMContentLoaded', () => {
  const previous = document.getElementById('previous');
  const next = document.getElementById('next');

  document.addEventListener('keyup', (event) => {
    if (event.key === 'ArrowLeft') {
      if(previous) previous.click();
    } else if (event.key === 'ArrowRight') {
      if(next) next.click();
    }
  });
});

// Hide the .name element and style summary elements inside baseline-status web component
document.addEventListener('DOMContentLoaded', () => {
  function modifyBaseline() {
    const baselineElements = document.querySelectorAll('baseline-status');

    baselineElements.forEach(element => {
      if (element.shadowRoot) {
        const nameElements = element.shadowRoot.querySelectorAll('.name');
        nameElements.forEach(nameEl => {
          nameEl.style.display = 'none';
        });

        const summaryElements = element.shadowRoot.querySelectorAll('summary');
        summaryElements.forEach(summaryEl => {
          summaryEl.style.padding = '0';
        });

        let baselineBrowsers = element.shadowRoot.querySelector('.baseline-status-browsers');
        baselineBrowsers.style.alignItems = 'center';
        const browserSpans = baselineBrowsers.querySelectorAll('span');
        browserSpans.forEach(spanEl => {
          spanEl.style.height = '21px';
        });
      }
    });
  }

  modifyBaseline();
  setTimeout(modifyBaseline, 100);
});
