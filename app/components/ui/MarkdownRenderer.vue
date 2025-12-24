<template>
  <div class="markdown-renderer prose prose-sm max-w-none">
    <div v-html="renderedMarkdown"></div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  content: string
}

const props = defineProps<Props>()

// Enhanced markdown renderer
const renderedMarkdown = computed(() => {
  let html = props.content

  // Split into lines for better processing
  const lines = html.split('\n')
  const processedLines: string[] = []

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]

    if (!line) continue

    // Headers
    if (line.startsWith('# ')) {
      processedLines.push(`<h1 class="text-2xl font-bold text-gray-900 mt-8 mb-6 pb-2 border-b border-lime-200">${line.substring(2)}</h1>`)
      continue
    }
    if (line.startsWith('## ')) {
      processedLines.push(`<h2 class="text-xl font-semibold text-gray-900 mt-8 mb-4 pb-1 border-b border-gray-100">${line.substring(3)}</h2>`)
      continue
    }
    if (line.startsWith('### ')) {
      processedLines.push(`<h3 class="text-lg font-semibold text-gray-900 mt-6 mb-3">${line.substring(4)}</h3>`)
      continue
    }

    // Empty lines
    if (line.trim() === '') {
      processedLines.push('')
      continue
    }

    // Process inline elements
    const processedLine = line
      // Bold
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-900">$1</strong>')
      // Italic
      .replace(/\*(.*?)\*/g, '<em class="italic text-gray-700">$1</em>')
      // Inline code
      .replace(/`([^`]+)`/g, '<code class="bg-slate-100 text-slate-800 px-2 py-1 rounded font-mono text-sm border border-slate-200">$1</code>')
      // Links
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-lime-600 hover:text-lime-800 font-medium transition-colors duration-200" style="text-decoration: none; border-bottom: 2px solid transparent;" target="_blank" rel="noopener noreferrer">$1</a>')

    processedLines.push(processedLine)
  }

  // Join lines back
  html = processedLines.join('\n')

  // Process lists (handle each list item individually)
  html = html.replace(/^- (.*$)/gm, '<li class="mb-2 text-gray-700 leading-relaxed" style="padding-left: 0.5rem;">$1</li>')
  html = html.replace(/^(\d+)\. (.*$)/gm, '<li class="mb-2 text-gray-700 leading-relaxed" style="padding-left: 0.5rem;">$2</li>')

  // Wrap consecutive list items in ul/ol tags
  html = html.replace(/(<li[^>]*>.*?<\/li>\s*)+/gs, (match) => {
    // Check if it contains numbered items (if so, make it ordered list)
    if (match.includes('<li') && match.match(/^\d+\./)) {
      return `<ol class="mb-6 pl-6 list-decimal">${match}</ol>`
    } else {
      return `<ul class="mb-6 pl-6 list-disc">${match}</ul>`
    }
  })

  // Process paragraphs (anything that's not already processed)
  html = html.replace(/^(?!<(?:h[1-6]|ul|ol|li|pre|code|p))(.+)$/gm, (match) => {
    if (match.trim()) {
      return `<p class="mb-4 leading-7 text-gray-700">${match.trim()}</p>`
    }
    return match
  })

  // Code blocks (process after other replacements)
  html = html.replace(/```\s*(\w+)?\s*\n([\s\S]*?)\n\s*```/g, (match, lang, code) => {
    const escapedCode = escapeHtml(code.trim())
    return `<pre class="bg-slate-900 text-slate-100 rounded-lg p-6 mb-6 overflow-x-auto shadow-lg border border-slate-700" style="font-family: 'JetBrains Mono', 'Fira Code', 'Monaco', 'Cascadia Code', 'Roboto Mono', monospace; font-size: 0.875rem; line-height: 1.6; position: relative;"><div style="content: ''; position: absolute; top: 1rem; left: 1rem; width: 12px; height: 12px; border-radius: 50%; background: #ff5f56; box-shadow: 20px 0 0 #ffbd2e, 40px 0 0 #27ca3f;"></div><code>${escapedCode}</code></pre>`
  })

  // Clean up multiple empty paragraphs
  html = html.replace(/(<p[^>]*><\/p>\s*)+/g, '<br>')

  // Remove leading/trailing whitespace
  html = html.trim()

  return html
})

// Copy code functionality
function copyToClipboard(text: string) {
  navigator.clipboard.writeText(text).then(() => {
    // Could add a toast notification here
    console.log('Code copied to clipboard')
  }).catch(err => {
    console.error('Failed to copy code: ', err)
  })
}

// Event listener for copy buttons
onMounted(() => {
  if (import.meta.client) {
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement
      if (target.matches('pre::after') || target.closest('pre::after')) {
        const pre = target.closest('pre') as HTMLPreElement
        if (pre) {
          const code = pre.querySelector('code')
          if (code) {
            copyToClipboard(code.textContent || '')
          }
        }
      }
    })
  }
})

function escapeHtml(text: string): string {
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML
}
</script>

<style scoped>
.markdown-renderer {
  @apply text-gray-800 leading-relaxed;
}

/* Typography */
.markdown-renderer :deep(h1) {
  @apply text-2xl font-bold text-gray-900 mt-8 mb-6 pb-2 border-b border-lime-200;
}

.markdown-renderer :deep(h2) {
  @apply text-xl font-semibold text-gray-900 mt-8 mb-4 pb-1 border-b border-gray-100;
}

.markdown-renderer :deep(h3) {
  @apply text-lg font-semibold text-gray-900 mt-6 mb-3;
}

.markdown-renderer :deep(h4) {
  @apply text-base font-semibold text-gray-900 mt-4 mb-2;
}

/* Paragraphs and text */
.markdown-renderer :deep(p) {
  @apply mb-4 leading-7 text-gray-700;
  line-height: 1.75;
}

.markdown-renderer :deep(strong) {
  @apply font-semibold text-gray-900;
}

.markdown-renderer :deep(em) {
  @apply italic text-gray-700;
}

/* Lists */
.markdown-renderer :deep(ul), :deep(ol) {
  @apply mb-6 pl-0;
}

.markdown-renderer :deep(li) {
  @apply mb-2 text-gray-700 leading-relaxed pl-4;
}

.markdown-renderer :deep(ul li::marker) {
  @apply text-lime-600;
}

.markdown-renderer :deep(ol li::marker) {
  @apply text-lime-600 font-medium;
}

/* Links */
.markdown-renderer :deep(a) {
  @apply text-lime-600 hover:text-lime-800 font-medium transition-colors duration-200;
  text-decoration: none;
  border-bottom: 2px solid transparent;
}

.markdown-renderer :deep(a:hover) {
  border-bottom-color: currentColor;
}

/* Code blocks */
.markdown-renderer :deep(pre) {
  @apply bg-slate-900 text-slate-100 rounded-lg p-6 mb-6 overflow-x-auto shadow-lg border border-slate-700;
  font-family: 'JetBrains Mono', 'Fira Code', 'Monaco', 'Cascadia Code', 'Roboto Mono', monospace;
  font-size: 0.875rem;
  line-height: 1.6;
  position: relative;
  padding-right: 3rem; /* Space for copy button */
}

.markdown-renderer :deep(pre::before) {
  content: '';
  position: absolute;
  top: 1rem;
  left: 1rem;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #ff5f56;
  box-shadow: 20px 0 0 #ffbd2e, 40px 0 0 #27ca3f;
  z-index: 1;
}

/* Copy button */
.markdown-renderer :deep(pre::after) {
  content: '📋';
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 0.375rem;
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
  color: #e2e8f0;
  cursor: pointer;
  transition: all 0.2s ease;
  z-index: 1;
}

.markdown-renderer :deep(pre:hover::after) {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.3);
}

.markdown-renderer :deep(pre::after:hover) {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(1.05);
}

.markdown-renderer :deep(pre code) {
  background: none;
  padding: 0;
  border-radius: 0;
  color: inherit;
  font-size: inherit;
  font-family: inherit;
}

/* Inline code */
.markdown-renderer :deep(code:not(pre code)) {
  @apply bg-slate-100 text-slate-800 px-2 py-1 rounded font-mono text-sm border border-slate-200;
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
}

/* Blockquotes */
.markdown-renderer :deep(blockquote) {
  @apply border-l-4 border-lime-400 bg-lime-50 pl-6 pr-4 py-4 my-6 rounded-r-lg;
}

.markdown-renderer :deep(blockquote p) {
  @apply text-gray-700 italic mb-0;
}

/* Tables */
.markdown-renderer :deep(table) {
  @apply w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200 my-6;
}

.markdown-renderer :deep(th) {
  @apply bg-gray-50 border border-gray-200 px-4 py-3 text-left font-semibold text-gray-900;
}

.markdown-renderer :deep(td) {
  @apply border border-gray-200 px-4 py-3 text-gray-700;
}

.markdown-renderer :deep(tr:nth-child(even)) {
  @apply bg-gray-50;
}

/* Horizontal rules */
.markdown-renderer :deep(hr) {
  @apply border-0 border-t border-gray-200 my-8;
}

/* Images */
.markdown-renderer :deep(img) {
  @apply rounded-lg shadow-md max-w-full h-auto my-6;
}

/* Responsive design */
@media (max-width: 640px) {
  .markdown-renderer :deep(h1) {
    @apply text-xl;
  }

  .markdown-renderer :deep(h2) {
    @apply text-lg;
  }

  .markdown-renderer :deep(pre) {
    @apply p-4 text-xs;
  }

  .markdown-renderer :deep(code:not(pre code)) {
    @apply text-xs px-1.5 py-0.5;
  }
}

/* Dark mode support (if needed) */
@media (prefers-color-scheme: dark) {
  .markdown-renderer :deep(.dark\\:text-white) {
    @apply text-white;
  }

  .markdown-renderer :deep(.dark\\:bg-gray-900) {
    @apply bg-gray-900;
  }
}

/* Custom scrollbar for code blocks */
.markdown-renderer :deep(pre::-webkit-scrollbar) {
  height: 6px;
}

.markdown-renderer :deep(pre::-webkit-scrollbar-track) {
  @apply bg-slate-800 rounded;
}

.markdown-renderer :deep(pre::-webkit-scrollbar-thumb) {
  @apply bg-slate-600 rounded;
}

.markdown-renderer :deep(pre::-webkit-scrollbar-thumb:hover) {
  @apply bg-slate-500;
}

/* Focus styles for accessibility */
.markdown-renderer :deep(a:focus) {
  @apply outline-none ring-2 ring-lime-500 ring-offset-2;
}

/* Print styles */
@media print {
  .markdown-renderer :deep(pre) {
    @apply bg-white border border-gray-300 text-black;
  }

  .markdown-renderer :deep(code:not(pre code)) {
    @apply bg-gray-100 text-black;
  }
}
</style>
