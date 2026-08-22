interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  intro?: string;
}

const SectionHeading = ({ eyebrow, title, intro }: SectionHeadingProps) => {
  return (
    <div className="text-center mb-12 lg:mb-16 animate-fade-in">
      {eyebrow && (
        <p className="text-primary font-semibold uppercase tracking-widest text-sm lg:text-base mb-4">
          {eyebrow}
        </p>
      )}
      <h2 className="text-4xl lg:text-5xl font-bold text-cream mb-4 font-heading">
        {title}
      </h2>
      {intro && (
        <p className="text-lg text-cream/80 max-w-3xl mx-auto leading-relaxed">
          {intro}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
