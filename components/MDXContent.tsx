'use client'

import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote'

type MDXContentProps = {
  source: MDXRemoteSerializeResult
}

const components = {
  h1: (props: any) => <h1 className="text-4xl font-bold mt-8 mb-4 text-slate-100" {...props} />,
  h2: (props: any) => <h2 className="text-3xl font-bold mt-8 mb-4 text-slate-100" {...props} />,
  h3: (props: any) => <h3 className="text-2xl font-bold mt-6 mb-3 text-slate-100" {...props} />,
  p: (props: any) => <p className="text-lg text-slate-300 mb-6 leading-relaxed" {...props} />,
  ul: (props: any) => <ul className="list-disc list-inside mb-6 text-slate-300 space-y-2" {...props} />,
  ol: (props: any) => <ol className="list-decimal list-inside mb-6 text-slate-300 space-y-2" {...props} />,
  li: (props: any) => <li className="text-lg" {...props} />,
  a: (props: any) => <a className="text-primary-400 hover:text-primary-300 underline" {...props} />,
  blockquote: (props: any) => (
    <blockquote className="border-l-4 border-primary-500 pl-4 italic my-6 text-slate-400" {...props} />
  ),
  code: (props: any) => {
    const { className, children } = props
    if (className) {
      return (
        <code
          className="block bg-slate-900 border border-slate-800 rounded-lg p-6 overflow-x-auto text-sm mb-6 text-slate-200"
          {...props}
        />
      )
    }
    return (
      <code className="bg-slate-800 px-2 py-1 rounded text-sm text-primary-300" {...props} />
    )
  },
}

export default function MDXContent({ source }: MDXContentProps) {
  return (
    <div className="prose prose-invert prose-lg max-w-none">
      <MDXRemote {...source} components={components} />
    </div>
  )
}
