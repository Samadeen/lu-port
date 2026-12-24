import Link from 'next/link';
import type {
  ButtonAsButton,
  ButtonProps,
  ButtonSharedProps,
} from '@/src/types';

const baseClassName =
  'btn-fill inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-4 text-base font-bold leading-none tracking-normal focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-0 focus-visible:outline-[#c2363c] disabled:pointer-events-none disabled:opacity-40';

const styleClassName = {
  primary: 'btn-fill-primary',
  secondary: 'btn-fill-secondary',
} as const;

function isExternalHref(href: string) {
  return href.startsWith('http://') || href.startsWith('https://');
}

export default function Button(props: ButtonProps) {
  const {
    children,
    style = 'primary',
    className,
    showArrow = false,
    ...rest
  } = props;
  const classes =
    `${baseClassName} ${styleClassName[style]} ${className ?? ''}`.trim();
  const content = (
    <>
      {children}
      {showArrow ? <span aria-hidden="true">→</span> : null}
    </>
  );

  if ('href' in rest && rest.href) {
    const { href, target, ...anchorProps } = rest;
    const useAnchor = isExternalHref(href) || Boolean(anchorProps.download);

    if (useAnchor) {
      return (
        <a href={href} className={classes} {...anchorProps}>
          {content}
        </a>
      );
    }

    return (
      <Link target={target} href={href} className={classes} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const { type = 'button', ...buttonProps } = rest as Omit<
    ButtonAsButton,
    keyof ButtonSharedProps
  >;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
