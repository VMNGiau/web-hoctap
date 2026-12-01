import katex from 'katex'

interface MathTextProps {
  text: string
  className?: string
  block?: boolean
}

export function MathText({ text, className = '', block = false }: MathTextProps) {
  if (block) {
    const html = katex.renderToString(text, {
      displayMode: true,
      throwOnError: false,
      strict: false,
    })
    return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />
  }

  // Split text on $...$ inline math delimiters
  const parts = text.split(/(\$[^$]+\$)/g)
  return (
    <span className={className}>
      {parts.map((part, i) => {
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          const tex = part.slice(1, -1)
          const html = katex.renderToString(tex, {
            displayMode: false,
            throwOnError: false,
            strict: false,
          })
          return (
            <span
              key={i}
              className="inline-block align-middle mx-0.5"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          )
        }
        return <span key={i}>{part}</span>
      })}
    </span>
  )
}
