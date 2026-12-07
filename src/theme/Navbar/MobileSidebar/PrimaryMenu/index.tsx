import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';

const documentationItems = [
  {label: '🚀 Welcome', href: '/docs/'},
  {label: '🤖 Project Documentation', href: '/docs/projects/'},
  {label: '🛡️ Security Tools', href: '/docs/security-tools/'},
];

export default function NavbarMobilePrimaryMenu(): ReactNode {
  const closeMobileSidebar = () => {
    document.querySelector<HTMLButtonElement>('.navbar__toggle')?.click();
  };

  return (
    <ul className="menu__list">
      {documentationItems.map((item) => (
        <li className="menu__list-item" key={item.href}>
          <Link
            className="menu__link"
            to={item.href}
            onClick={closeMobileSidebar}>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
