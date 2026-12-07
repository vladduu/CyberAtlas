import type {ReactNode} from 'react';

type Props = {
  header: ReactNode;
  primaryMenu: ReactNode;
};

export default function NavbarMobileSidebarLayout({
  header,
  primaryMenu,
}: Props): ReactNode {
  return (
    <div className="theme-layout-navbar-sidebar navbar-sidebar">
      {header}
      <div className="navbar-sidebar__items">
        <div className="theme-layout-navbar-sidebar-panel navbar-sidebar__item menu">
          {primaryMenu}
        </div>
      </div>
    </div>
  );
}
