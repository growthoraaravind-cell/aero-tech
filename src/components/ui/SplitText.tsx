interface Props {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  id?: string;
}

/** Render headings as visible text without depending on an animation to reveal them. */
export function SplitText({ text, as = 'h2', className, id }: Props) {
  const Tag = as;
  return <Tag className={className} id={id}>{text}</Tag>;
}
