import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: (props) => <h1 className="mt-8 text-3xl font-bold tracking-tight" {...props} />,
    h2: (props) => <h2 className="mt-8 text-2xl font-semibold tracking-tight" {...props} />,
    h3: (props) => <h3 className="mt-6 text-xl font-semibold" {...props} />,
    p: (props) => <p className="my-4 leading-7 text-muted-foreground" {...props} />,
    a: (props) => <a className="text-primary underline underline-offset-4" {...props} />,
    ul: (props) => <ul className="my-4 list-disc space-y-2 pl-5 text-muted-foreground" {...props} />,
    ol: (props) => <ol className="my-4 list-decimal space-y-2 pl-5 text-muted-foreground" {...props} />,
    blockquote: (props) => (
      <blockquote className="my-6 border-l-2 border-primary pl-4 italic text-muted-foreground" {...props} />
    ),
    ...components,
  };
}
