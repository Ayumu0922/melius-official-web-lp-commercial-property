import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  HTMLAttributes,
  ImgHTMLAttributes,
  ReactNode,
} from 'react';

interface ChildrenProps {
  children: ReactNode;
}

interface WordmarkProps extends HTMLAttributes<HTMLDivElement> {
  label: string;
}

interface ImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
}

interface NavLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  label: string;
}

export function PageShell({ children, ...props }: HTMLAttributes<HTMLElement> & ChildrenProps) {
  return (
    <main
      {...props}
      className="min-h-screen overflow-x-clip bg-[#f8f7f4] font-body text-[#111111] dark:bg-[#111111] dark:text-[#f6f4ef]"
    >
      {children}
    </main>
  );
}

export function Wordmark({ label, ...props }: WordmarkProps) {
  return (
    <div {...props} className="font-script text-[52px] font-normal leading-none tracking-normal sm:text-[62px]">
      {label}
    </div>
  );
}

export function NavLink({ label, ...props }: NavLinkProps) {
  return (
    <a
      {...props}
      className="inline-flex min-h-12 items-center text-[16px] font-semibold leading-none text-current transition hover:opacity-55"
    >
      {label}
    </a>
  );
}

export function HeaderButton({ children, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & ChildrenProps) {
  return (
    <button
      {...props}
      className="inline-flex min-h-10 min-w-10 items-center justify-center border border-current/20 px-3 text-[12px] font-bold uppercase leading-none text-current transition hover:bg-current hover:text-white dark:hover:text-[#111111]"
    >
      {children}
    </button>
  );
}

export function OutlineLink({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & ChildrenProps) {
  return (
    <a
      {...props}
      className="inline-flex min-h-[58px] min-w-[145px] items-center justify-center border border-white/45 px-8 text-center text-[15px] font-semibold leading-4 text-white transition hover:border-white hover:bg-white hover:text-[#111111] sm:min-w-[160px]"
    >
      {children}
    </a>
  );
}

export function EditorialLink({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & ChildrenProps) {
  return (
    <a
      {...props}
      className="inline-flex min-h-[58px] items-center justify-center border border-current/40 px-8 text-[15px] font-semibold leading-none text-current transition hover:bg-current hover:text-white dark:hover:text-[#111111]"
    >
      {children}
    </a>
  );
}

export function ImageTile({ src, alt, ...props }: ImageProps) {
  return (
    <img
      {...props}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover"
    />
  );
}

export function FooterLink({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & ChildrenProps) {
  return (
    <a {...props} className="block py-1 text-[15px] leading-7 text-current transition hover:opacity-55">
      {children}
    </a>
  );
}
