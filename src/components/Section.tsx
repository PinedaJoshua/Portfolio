interface SectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

export default function Section({ id, children, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      className={`py-24 px-4 sm:px-6 max-w-6xl mx-auto ${className}`}
    >
      {children}
    </section>
  );
}
