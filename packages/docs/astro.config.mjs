import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import { visit } from 'unist-util-visit';

import tailwindcss from '@tailwindcss/vite';

function rehypeScrollableTables() {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName === 'table' && parent) {
        const wrapper = {
          type: 'element',
          tagName: 'div',
          properties: {
            className: ['overflow-auto clamp-[px,5,10] clamp-[mx,-5,-10]'],
          },
          children: [node],
        };
        parent.children[index] = wrapper;
      }
    });
  };
}

export default defineConfig({
  // Astro 7 defaults to the satteri processor, which does not run rehype
  // plugins. Use unified to keep the rehype pipeline (MDX inherits it).
  markdown: {
    processor: unified({ rehypePlugins: [rehypeScrollableTables] }),
  },
  integrations: [
    mdx({
      syntaxHighlight: 'shiki',
      shikiConfig: { theme: 'github-light' },
    }),
  ],
  // Astro 7 defaults to 'jsx', which drops the space where a line break
  // separates text from an inline element. `true` keeps the HTML behavior.
  compressHTML: true,
  output: 'static',
  site: 'https://nicolas-cusan.github.io/tailwind-clamp',
  base: '/tailwind-clamp',

  vite: {
    plugins: [tailwindcss()],
  },
});
