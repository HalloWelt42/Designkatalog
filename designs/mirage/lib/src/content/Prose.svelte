<script>
  // mirage/prose - Langtext mit dem Typografie-Plugin und den Eigenregeln der Vorlage (Vorgabe 1.3, H1):
  // Überschriften 24 / 20 / 18 / 16 px, Inline-Code grau mit violetter Schrift ohne Backticks,
  // Links indigo-700 (Hover indigo-600 ohne Unterstrich, dunkel indigo-300), strong und Zitat dunkel gray-300,
  // Bilder rounded-xl shadow-md (Klasse no-format ohne), Tabellen volle Breite und waagrecht scrollbar.
  // docs: Doku mit prose-invert und Sprungzielen unter der Kopfleiste. article: Artikel und Erweiterung.
  /** @type {{ variant?: 'docs' | 'article', class?: string, children: import('svelte').Snippet }} */
  let { variant = 'article', class: className = '', children } = $props();

  const common = [
    'prose max-w-none',
    'prose-h1:text-2xl prose-h2:text-xl prose-h3:text-lg prose-h4:text-base',
    'prose-code:before:content-none prose-code:after:content-none',
    '[&_:not(pre)>code]:rounded [&_:not(pre)>code]:bg-gray-200 [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:text-sm [&_:not(pre)>code]:font-medium [&_:not(pre)>code]:text-purple-600',
    'dark:[&_:not(pre)>code]:bg-gray-800 dark:[&_:not(pre)>code]:text-purple-300',
    'prose-a:text-indigo-700 prose-a:hover:text-indigo-600 prose-a:hover:no-underline dark:prose-a:text-indigo-300',
    'prose-a:rounded-sm prose-a:focus-visible:outline-none prose-a:focus-visible:ring-2 prose-a:focus-visible:ring-indigo-500/60',
    'dark:prose-strong:text-gray-300 dark:prose-blockquote:text-gray-300',
    'prose-img:rounded-xl prose-img:shadow-md [&_.no-format]:rounded-none [&_.no-format]:shadow-none',
    'prose-table:block prose-table:w-full prose-table:overflow-x-auto',
  ];
  const variants = {
    docs: 'dark:prose-invert prose-headings:scroll-mt-20 prose-headings:text-gray-800 sm:prose-headings:scroll-mt-32 dark:prose-headings:text-gray-50',
    article: 'min-w-0 grow text-gray-600 dark:text-gray-400 dark:prose-headings:text-white',
  };
  const ids = { docs: 'mirage/prose-docs', article: 'mirage/prose' };
</script>

<div data-el={ids[variant]} class={[common, variants[variant], className]}>
  {@render children()}
</div>
