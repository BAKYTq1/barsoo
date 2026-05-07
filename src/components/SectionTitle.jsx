function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-8">
      <h2 className="text-3xl font-bold text-brand-900">{title}</h2>
      {subtitle && <p className="mt-2 max-w-2xl text-gray-600">{subtitle}</p>}
    </div>
  );
}

export default SectionTitle;
