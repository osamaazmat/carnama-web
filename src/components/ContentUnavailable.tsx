export function ContentUnavailable({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <div className="page-fade">
      <section>
        <div className="site-wrap max-w-3xl py-16 sm:py-24">
          <h1 className="text-4xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-text-secondary">
            {body}
          </p>
        </div>
      </section>
    </div>
  );
}
