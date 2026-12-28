import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Reusable FooterCard component for information/link cards inside Footer.
 *
 * Props:
 * - title: string (optional) — Card heading
 * - description: string (optional) — Short helper description text
 * - links: Array<{ label: string, to?: string, href?: string, external?: boolean, onClick?: Function }> (optional)
 * - icon: ReactNode (optional) — Leading icon element
 * - variant: 'glass' | 'inline' | 'highlight' (default: 'glass')
 * - className: string (optional)
 * - children: ReactNode (optional) — Custom content (e.g., stats, CTA button, social links)
 */
export default function FooterCard({
  title,
  description,
  links = [],
  icon,
  variant = 'glass',
  className = '',
  children,
}) {
  const variantClass = `aa-footer-card--${variant}`;

  return (
    <div className={`aa-footer-card ${variantClass} ${className}`.trim()}>
      {(icon || title) && (
        <div className="aa-footer-card-header">
          {icon && (
            <span className="aa-footer-card-icon" aria-hidden="true">
              {icon}
            </span>
          )}
          {title && <h3 className="aa-footer-card-title">{title}</h3>}
        </div>
      )}

      {description && <p className="aa-footer-card-desc">{description}</p>}

      {links.length > 0 && (
        <ul className="aa-footer-card-links">
          {links.map((item, idx) => (
            <li key={`${item.label}-${idx}`}>
              {item.to ? (
                <Link to={item.to} className="aa-footer-card-link" onClick={item.onClick}>
                  {item.label}
                </Link>
              ) : (
                <a
                  href={item.href || '#'}
                  className="aa-footer-card-link"
                  onClick={item.onClick}
                  {...(item.external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  {item.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      )}

      {children && <div className="aa-footer-card-body">{children}</div>}
    </div>
  );
}
