function SectionHeader({ number, eyebrow, title, children }) {
  return (
    <header className="flex max-w-4xl flex-col gap-4">
      <p className="text-sm font-semibold tracking-widest text-glacier-700 uppercase dark:text-glacier-300">
        {number} — {eyebrow}
      </p>
      <h2 className="font-display text-4xl leading-tight font-extrabold text-polar-900 sm:text-5xl dark:text-polar-50">
        {title}
      </h2>
      <p className="text-lg text-polar-700 dark:text-polar-200">{children}</p>
    </header>
  );
}

export default SectionHeader;
