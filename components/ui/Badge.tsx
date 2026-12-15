import type { CSSProperties, ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  href?: string;
  /** Shows a pulsing green dot before the text */
  dot?: boolean;
  className?: string;
  style?: CSSProperties;
}

export default function Badge({ children, href, dot, className = "", style }: BadgeProps) {
  const classes = `inline-flex w-fit items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-700 ${className}`;

  const content = (
    <>
      {dot && (
        <span className="relative flex size-2.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
        </span>
      )}
      {children}
    </>
  );

  if (href) {
    return (
      <a href={href} style={style} className={`${classes} transition-colors hover:border-zinc-300`}>
        {content}
      </a>
    );
  }
  return (
    <span style={style} className={classes}>
      {content}
    </span>
  );
}
