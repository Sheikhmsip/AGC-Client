import { Link } from 'react-router-dom';

const variants = {
  primary: 'bg-primary text-navy hover:bg-primary-dark',
  outline: 'border border-paper/40 text-paper hover:border-paper hover:bg-paper/5',
  outlineNavy: 'border border-navy/30 text-navy hover:border-navy hover:bg-navy/5',
  ghost: 'text-navy hover:text-primary-dark',
};

export default function Button({
  as = 'button',
  to,
  href,
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-200 ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
