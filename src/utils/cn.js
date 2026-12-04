import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

// clsx joins classes conditionally; twMerge drops the ones that clash (last one wins)
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
