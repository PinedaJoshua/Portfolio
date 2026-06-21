interface SectionHeadingProps {
  label: string;
  title: string;
}

export default function SectionHeading({ label, title }: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <p className="text-indigo-400 text-sm font-mono uppercase tracking-widest mb-2">
        {label}
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold text-white">{title}</h2>
      <div className="mt-3 h-0.5 w-12 bg-indigo-500 rounded-full" />
    </div>
  );
}
