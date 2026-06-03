import { useState } from 'react';
import {
  Activity,
  FileText,
  LayoutDashboard,
  Menu,
  Package,
  Settings,
  ShoppingCart,
  Users,
  X,
} from 'lucide-react';

const navItems = [
  { label: 'Dashboard', page: 'dashboard', icon: LayoutDashboard },
  { label: 'Customers', page: 'customers', icon: Users },
  { label: 'Analytics', page: 'analytics', icon: Activity },
];

const managementItems = [
  { label: 'Orders', page: 'orders', icon: ShoppingCart },
  { label: 'Products', page: 'products', icon: Package },
  { label: 'Reports', page: 'reports', icon: FileText },
  { label: 'Settings', page: 'settings', icon: Settings },
];

function SidebarSection({ activePage, title, items, onNavigate }) {
  return (
    <div className="sidebar-section">
      <p className="sidebar-section-title">{title}</p>
      <nav className="nav-list" aria-label={title}>
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <a
              href={`#${item.page}`}
              className={`nav-item${activePage === item.page ? ' active' : ''}`}
              key={item.label}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(item.page);
              }}
            >
              <Icon size={18} />
              {item.label}
            </a>
          );
        })}
      </nav>
    </div>
  );
}

function Navbar({ activePage, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavigate = (page) => {
    onNavigate(page);
    setIsOpen(false);
  };

  return (
    <aside className={`sidebar${isOpen ? ' open' : ''}`} aria-label="Main navigation">
      <div className="sidebar-header">
        <div className="brand">
          <LayoutDashboard size={24} />
          <span>Admin</span>
        </div>

        <button
          type="button"
          className="mobile-menu-button"
          aria-expanded={isOpen}
          aria-controls="sidebar-menu"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className="sidebar-body" id="sidebar-menu">
        <div className="sidebar-sections">
          <SidebarSection
            activePage={activePage}
            title="Menu"
            items={navItems}
            onNavigate={handleNavigate}
          />
          <SidebarSection
            activePage={activePage}
            title="Management"
            items={managementItems}
            onNavigate={handleNavigate}
          />
        </div>

        <div className="sidebar-profile">
          <div className="avatar" aria-hidden="true">
            AS
          </div>
          <div>
            <strong>Admin User</strong>
            <span>admin@example.com</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Navbar;
