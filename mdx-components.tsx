import type { MDXComponents } from 'mdx/types'
import { MDXContent } from '@/components/mdx'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...MDXContent,
    ...components,
  }
}
