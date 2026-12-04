import { cn } from '../utils/cn.js';

const BASE =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 font-semibold transition focus-visible:ring-2 focus-visible:ring-glacier-500 focus-visible:ring-offset-2 focus-visible:ring-offset-polar-50 focus-visible:outline-hidden dark:focus-visible:ring-glacier-300 dark:focus-visible:ring-offset-polar-950';

// Complete class names so Tailwind can find them in the code
const VARIANTS = {
  solid:
    'bg-glacier-700 text-polar-50 hover:bg-glacier-800 dark:bg-glacier-300 dark:text-polar-950 dark:hover:bg-glacier-200',
  outline:
    'border border-polar-900/30 text-polar-900 hover:bg-polar-900/5 dark:border-polar-50/50 dark:text-polar-50 dark:hover:bg-polar-50/10',
};

function ButtonLink({ variant = 'solid', className, children, ...props }) {
  return (
    <a className={cn(BASE, VARIANTS[variant], className)} {...props}>
      {children}
    </a>
  );
}

export default ButtonLink;
