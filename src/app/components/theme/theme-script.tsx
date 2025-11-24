export function ThemeScript() {
	return (
		<script
			dangerouslySetInnerHTML={{
				__html: `
          (function() {
            try {
              const theme = localStorage.getItem('theme') || 
                (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
              const html = document.documentElement;
              html.setAttribute('data-theme', theme);
              // Adiciona a classe 'dark' se necessário para o Tailwind
              if (theme === 'dark') {
                html.classList.add('dark');
              } else {
                html.classList.remove('dark');
              }
            } catch (e) {}
          })();
        `,
			}}
		/>
	);
}
