/**
 * Minimal class-name merger — no dependency on clsx/twMerge to keep
 * the bundle lean. Good enough for conditional Tailwind classes.
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
