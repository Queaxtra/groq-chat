import { marked, Renderer } from 'marked';

export function markdown(text: string): string {
  const renderer = new Renderer();

  renderer.code = ({ text, lang, escaped }) => {
    const language = lang;
    const code = text;
    const langClass = language ? `language-${language}` : '';
    return `
      <div class="code-block-container bg-input p-4 rounded-md border border-white/5 mb-4 mt-4">
        <pre><code class="${langClass}">${code}</code></pre>
      </div>
    `;
  };

  marked.use({ renderer });
  return marked(text) as string;
}
