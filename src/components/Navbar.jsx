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
  { label: 'Dashboard', href: '/', icon: LayoutDashboard, active: true },
  { label: 'Customers', href: '/', icon: Users },
  { label: 'Analytics', href: '/', icon: Activity },
];

const managementItems = [
  { label: 'Orders', href: '/', icon: ShoppingCart },
  { label: 'Products', href: '/', icon: Package },
  { label: 'Reports', href: '/', icon: FileText },
  { label: 'Settings', href: '/', icon: Settings },
];

function SidebarSection({ title, items, onNavigate }) {
  return (
    <div className="sidebar-section">
      <p className="sidebar-section-title">{title}</p>
      <nav className="nav-list" aria-label={title}>
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <a
              href={item.href}
              className={`nav-item${item.active ? ' active' : ''}`}
              key={item.label}
              onClick={onNavigate}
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

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => {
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
          <SidebarSection title="Menu" items={navItems} onNavigate={closeMenu} />
          <SidebarSection
            title="Management"
            items={managementItems}
            onNavigate={closeMenu}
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
