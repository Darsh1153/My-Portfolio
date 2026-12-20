export function ThemeScript() {
  const script = `
    (function() {
      const stored = localStorage.getItem('theme');
      const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      const theme = stored === 'dark' || stored === 'light' ? stored : system;
      document.documentElement.classList.add(theme);
    })();
  `;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
