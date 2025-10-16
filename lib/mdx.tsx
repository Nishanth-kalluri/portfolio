import { compile, run } from '@mdx-js/mdx'
import * as runtime from 'react/jsx-runtime'
import { MDXContent } from '@/components/mdx'

export async function renderMDX(source: string) {
  const code = String(await compile(source, { outputFormat: 'function-body' }))
  const { default: MDXModule } = await run(code, runtime as any)
  return <MDXModule components={MDXContent} />
}
