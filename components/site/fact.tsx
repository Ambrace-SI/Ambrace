/** One short fact in a <dl>: a term and a line about it. */
export function Fact({ term, text }: { term: string; text: string }) {
  return (
    <div>
      <dt className="font-heading text-lg leading-snug font-medium tracking-[-0.015em]">
        {term}
      </dt>
      <dd className="mt-1.5 text-muted-foreground">{text}</dd>
    </div>
  );
}
