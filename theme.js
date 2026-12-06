const themePreference = window.matchMedia('(prefers-color-scheme: dark)');
const themeKey = 'lapotist-theme';
const root = document.documentElement;

try {
  const savedTheme = localStorage.getItem(themeKey);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.dataset.theme = savedTheme;
  }
} catch {
  // The toggle still works for this page when browser storage is unavailable.
}

document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('#theme-toggle');

  function alternateTheme() {
    const currentTheme = root.dataset.theme ?? (themePreference.matches ? 'dark' : 'light');
    return currentTheme === 'dark' ? 'light' : 'dark';
  }

  function labelButton() {
    button.textContent = alternateTheme() === 'light' ? 'Light mode' : 'Dark mode';
  }

  button.addEventListener('click', () => {
    const theme = alternateTheme();
    root.dataset.theme = theme;
    labelButton();

    try {
      localStorage.setItem(themeKey, theme);
    } catch {
      // The current page already uses the selected theme.
    }
  });

  themePreference.addEventListener('change', labelButton);
  labelButton();
  button.hidden = false;
});
