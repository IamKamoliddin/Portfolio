const base =
  'group/button inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] px-5 py-2.5 text-base font-semibold transition-[background-color,border-color,color,translate,box-shadow] duration-200 active:translate-y-px';

const variants = {
  primary: 'button-3d bg-accent text-on-accent',
  secondary: 'border border-line-strong text-ink hover:border-ink hover:bg-surface-2',
  quiet: 'px-0 text-ink underline decoration-line-strong decoration-1 underline-offset-[6px] hover:decoration-accent hover:decoration-2',
};

/** Renders a link when `href` is given, otherwise a button. */
export default function Button({ variant = 'primary', href, className = '', children, ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`;
  if (!href) {
    return (
      <button type="button" className={`${classes} disabled:opacity-60`} {...props}>
        {children}
      </button>
    );
  }
  const external = /^https?:/.test(href);
  return (
    <a href={href} className={classes} {...(external && { target: '_blank', rel: 'noopener noreferrer' })} {...props}>
      {children}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
