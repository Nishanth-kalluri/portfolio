import type { MDXComponents } from 'mdx/types'

export const MDXContent: MDXComponents = {
  h1: ({ children }) => <h1 className="mdx-h1">{children}</h1>,
  h2: ({ children }) => <h2 className="mdx-h2">{children}</h2>,
  h3: ({ children }) => <h3 className="mdx-h3">{children}</h3>,
  h4: ({ children }) => <h4 className="mdx-h4">{children}</h4>,
  p: ({ children }) => <p className="mdx-p">{children}</p>,
  a: ({ href, children }) => (
    <a href={href} className="mdx-link" target={href?.startsWith('http') ? '_blank' : undefined} rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}>
      {children}
    </a>
  ),
  ul: ({ children }) => <ul className="mdx-ul">{children}</ul>,
  ol: ({ children }) => <ol className="mdx-ol">{children}</ol>,
  li: ({ children }) => <li className="mdx-li">{children}</li>,
  code: ({ children, className }) => {
    const isInline = !className
    if (isInline) {
      return <code className="mdx-code-inline">{children}</code>
    }
    return <code className={className}>{children}</code>
  },
  pre: ({ children }) => <pre className="mdx-pre">{children}</pre>,
  blockquote: ({ children }) => <blockquote className="mdx-blockquote">{children}</blockquote>,
  img: ({ src, alt }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt || ''} className="mdx-img" />
  ),
  hr: () => <hr className="mdx-hr" />,
  table: ({ children }) => <table className="mdx-table">{children}</table>,
  thead: ({ children }) => <thead className="mdx-thead">{children}</thead>,
  tbody: ({ children }) => <tbody className="mdx-tbody">{children}</tbody>,
  tr: ({ children }) => <tr className="mdx-tr">{children}</tr>,
  th: ({ children }) => <th className="mdx-th">{children}</th>,
  td: ({ children }) => <td className="mdx-td">{children}</td>,
}
