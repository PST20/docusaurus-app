import React from 'react';
import clsx from 'clsx';
export default function FooterLayout({style, links, logo, copyright}) {
  return (
    <footer
      className={clsx('footer', {
        'footer--dark': style === 'dark',
      })}>
      <div className="container container-fluid">
        {links}
        {(logo || copyright) && (
          <div className="footer__bottom text--center">
            <button type="button" className="button button--secondary button--lg" style={{display: 'flex'}}>
              <a href="https://docusaurus.io/docs/styling-layout">Terms and conditions</a>
            </button>
            {copyright}
            {logo && <div className="margin-bottom--sm">{logo}</div>}
          </div>
        )}
      </div>
    </footer>
  );
}
