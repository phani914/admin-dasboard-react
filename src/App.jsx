import { useState } from 'react';
import {
  Activity,
  BarChart3,
  Bell,
  CalendarClock,
  CheckCircle2,
  CreditCard,
  DollarSign,
  FileBarChart,
  Home,
  LineChart,
  Mail,
  MapPin,
  MessageSquare,
  Package,
  Phone,
  PieChart,
  Search,
  Send,
  ShoppingCart,
  Target,
  TrendingUp,
  UserPlus,
  Users,
} from 'lucide-react';
import Navbar from './components/Navbar.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import heroImage from './assets/dashboard-hero.png';
import './App.css';

const stats = [
  { label: 'Revenue', value: '$128.4K', trend: '+12.8%', icon: DollarSign },
  { label: 'Users', value: '24,891', trend: '+8.2%', icon: Users },
  { label: 'Activity', value: '1,284', trend: '+5.1%', icon: Activity },
];

const dashboardCards = [
  {
    title: 'Net Profit',
    value: '$42.8K',
    label: 'Monthly margin',
    trend: '+9.4%',
    tone: 'profit',
    icon: TrendingUp,
  },
  {
    title: 'Avg. Order',
    value: '$86.40',
    label: 'Across all channels',
    trend: '+3.1%',
    tone: 'order',
    icon: CreditCard,
  },
  {
    title: 'Conversion',
    value: '18.6%',
    label: 'Visitor to customer',
    trend: '+2.7%',
    tone: 'conversion',
    icon: Target,
  },
  {
    title: 'Renewals',
    value: '312',
    label: 'Due this week',
    trend: '24 today',
    tone: 'renewals',
    icon: CalendarClock,
  },
];

const recentOrders = [
  { id: '#1024', customer: 'Avery Stone', status: 'Paid', amount: '$240.00' },
  { id: '#1025', customer: 'Mira Patel', status: 'Pending', amount: '$118.50' },
  { id: '#1026', customer: 'Noah Reed', status: 'Paid', amount: '$420.25' },
  { id: '#1027', customer: 'Lina Chen', status: 'Review', amount: '$89.99' },
];

const topCustomers = [
  { name: 'Avery Stone', plan: 'Enterprise', orders: 18, value: '$8,240' },
  { name: 'Mira Patel', plan: 'Growth', orders: 12, value: '$4,920' },
  { name: 'Noah Reed', plan: 'Business', orders: 9, value: '$3,680' },
  { name: 'Lina Chen', plan: 'Starter', orders: 6, value: '$1,460' },
];

const inventoryItems = [
  { sku: 'PRD-204', product: 'Desk Hub Pro', stock: 124, status: 'In stock' },
  { sku: 'PRD-318', product: 'Smart Dock', stock: 32, status: 'Low stock' },
  { sku: 'PRD-441', product: 'Cloud License', stock: 0, status: 'Backorder' },
  { sku: 'PRD-509', product: 'Analytics Seat', stock: 86, status: 'In stock' },
];

const customerStats = [
  { label: 'Total customers', value: '24,891', trend: '+8.2%', icon: Users },
  { label: 'New this month', value: '1,284', trend: '+12.4%', icon: UserPlus },
  { label: 'Avg. lifetime value', value: '$3,420', trend: '+6.8%', icon: DollarSign },
  { label: 'Repeat orders', value: '68%', trend: '+4.1%', icon: ShoppingCart },
];

const customerSegments = [
  { name: 'Enterprise', count: '428 accounts', share: 78, revenue: '$842K' },
  { name: 'Growth', count: '1,248 accounts', share: 64, revenue: '$516K' },
  { name: 'Starter', count: '6,904 accounts', share: 46, revenue: '$294K' },
];

const customers = [
  {
    name: 'Avery Stone',
    company: 'Northstar Labs',
    email: 'avery@northstar.example',
    phone: '+1 555 0148',
    location: 'Austin, TX',
    plan: 'Enterprise',
    status: 'Active',
    orders: 18,
    spent: '$8,240',
    lastOrder: 'Jun 2, 2026',
  },
  {
    name: 'Mira Patel',
    company: 'Brightline Studio',
    email: 'mira@brightline.example',
    phone: '+1 555 0162',
    location: 'Seattle, WA',
    plan: 'Growth',
    status: 'Active',
    orders: 12,
    spent: '$4,920',
    lastOrder: 'May 29, 2026',
  },
  {
    name: 'Noah Reed',
    company: 'Reed & Co.',
    email: 'noah@reedco.example',
    phone: '+1 555 0189',
    location: 'Denver, CO',
    plan: 'Business',
    status: 'Review',
    orders: 9,
    spent: '$3,680',
    lastOrder: 'May 24, 2026',
  },
  {
    name: 'Lina Chen',
    company: 'Orbit Retail',
    email: 'lina@orbit.example',
    phone: '+1 555 0117',
    location: 'San Jose, CA',
    plan: 'Starter',
    status: 'At risk',
    orders: 6,
    spent: '$1,460',
    lastOrder: 'May 18, 2026',
  },
  {
    name: 'Mateo Garcia',
    company: 'Civic Cloud',
    email: 'mateo@civiccloud.example',
    phone: '+1 555 0125',
    location: 'Miami, FL',
    plan: 'Growth',
    status: 'Active',
    orders: 15,
    spent: '$5,720',
    lastOrder: 'Jun 1, 2026',
  },
];

const cards = [
  {
    title: 'Task Queue',
    description: 'Review pending approvals and keep internal workflows moving.',
    value: '16 tasks',
    meta: '6 due today',
    progress: 72,
    icon: CheckCircle2,
  },
  {
    title: 'Campaigns',
    description: 'Track active outreach and upcoming launches across channels.',
    value: '8 active',
    meta: '3 scheduled',
    progress: 58,
    icon: Send,
  },
  {
    title: 'Support',
    description: 'Monitor open conversations and response coverage for customers.',
    value: '24 tickets',
    meta: '92% SLA',
    progress: 86,
    icon: MessageSquare,
  },
];

const revenueChart = [
  { label: 'Jan', value: 42 },
  { label: 'Feb', value: 58 },
  { label: 'Mar', value: 51 },
  { label: 'Apr', value: 72 },
  { label: 'May', value: 68 },
  { label: 'Jun', value: 86 },
  { label: 'Jul', value: 91 },
];

const channelChart = [
  { label: 'Search', value: 78 },
  { label: 'Social', value: 52 },
  { label: 'Email', value: 66 },
  { label: 'Direct', value: 44 },
  { label: 'Referral', value: 38 },
];

const segmentChart = [
  { label: 'Enterprise', value: 42, color: '#0284c7' },
  { label: 'Growth', value: 34, color: '#0f766e' },
  { label: 'Starter', value: 24, color: '#f59e0b' },
];

const analyticsFunnel = [
  { label: 'Visitors', value: '182.4K', progress: 100 },
  { label: 'Trials', value: '24.8K', progress: 68 },
  { label: 'Qualified', value: '9.6K', progress: 44 },
  { label: 'Customers', value: '3.2K', progress: 24 },
];

const analyticsInsights = [
  { label: 'Best channel', value: 'Email', meta: '28.2% conversion' },
  { label: 'Fastest growth', value: 'Organic', meta: '+12.8% this month' },
  { label: 'Risk signal', value: 'Referral', meta: 'Traffic down 3.1%' },
];

const pageDetails = {
  analytics: {
    eyebrow: 'Performance intelligence',
    title: 'Analytics',
    search: 'Search analytics',
    action: 'Create insight',
    icon: BarChart3,
    heroTitle: 'Monitor trends, channel performance, and operating signals.',
    heroText:
      'Use daily metrics and channel movement to spot what needs attention before it becomes expensive.',
    metricLabel: 'Forecast accuracy',
    metricValue: '91.8%',
    metricMeta: '+5.2% this quarter',
    stats: [
      { label: 'Sessions', value: '182.4K', trend: '+11.2%', icon: Activity },
      { label: 'Conversion', value: '18.6%', trend: '+2.7%', icon: Target },
      { label: 'Pipeline', value: '$642K', trend: '+14.1%', icon: DollarSign },
      { label: 'Reports run', value: '1,480', trend: '+8.9%', icon: FileBarChart },
    ],
    tableTitle: 'Channel performance',
    tableEyebrow: 'Insights',
    columns: ['Channel', 'Visitors', 'Conversion', 'Revenue', 'Trend'],
    rows: [
      ['Organic search', '72,400', '21.4%', '$248K', '+12.8%'],
      ['Paid social', '38,920', '14.8%', '$118K', '+6.4%'],
      ['Email', '24,110', '28.2%', '$164K', '+18.1%'],
      ['Referral', '12,480', '17.6%', '$62K', '+4.9%'],
    ],
    sideTitle: 'Signal quality',
    sideItems: [
      { label: 'Healthy dashboards', value: '24' },
      { label: 'Stale reports', value: '3' },
      { label: 'Data alerts', value: '7' },
    ],
  },
  orders: {
    eyebrow: 'Fulfillment desk',
    title: 'Orders',
    search: 'Search orders',
    action: 'New order',
    icon: ShoppingCart,
    heroTitle: 'Track order flow from payment through fulfillment.',
    heroText:
      'Keep fulfillment teams aligned with payment state, delivery timing, and exceptions in one operating view.',
    metricLabel: 'Fulfillment SLA',
    metricValue: '96.4%',
    metricMeta: '42 open orders',
    stats: [
      { label: 'Total orders', value: '8,420', trend: '+9.8%', icon: ShoppingCart },
      { label: 'Paid orders', value: '7,910', trend: '+7.1%', icon: CreditCard },
      { label: 'Pending review', value: '128', trend: '18 today', icon: CheckCircle2 },
      { label: 'Revenue', value: '$128.4K', trend: '+12.8%', icon: DollarSign },
    ],
    tableTitle: 'Order queue',
    tableEyebrow: 'Processing',
    columns: ['Order', 'Customer', 'Payment', 'Fulfillment', 'Amount'],
    statusColumn: 3,
    rows: [
      ['#1028', 'Mateo Garcia', 'Paid', 'Packing', '$312.00'],
      ['#1029', 'Avery Stone', 'Paid', 'Ready', '$846.25'],
      ['#1030', 'Noah Reed', 'Review', 'On hold', '$129.99'],
      ['#1031', 'Mira Patel', 'Pending', 'Queued', '$218.50'],
    ],
    sideTitle: 'Fulfillment summary',
    sideItems: [
      { label: 'Ready to ship', value: '64' },
      { label: 'Awaiting payment', value: '18' },
      { label: 'Returns open', value: '9' },
    ],
  },
  products: {
    eyebrow: 'Catalog operations',
    title: 'Products',
    search: 'Search products',
    action: 'Add product',
    icon: Package,
    heroTitle: 'Manage product health, stock pressure, and catalog performance.',
    heroText:
      'Review inventory, pricing coverage, and product movement without digging through separate tools.',
    metricLabel: 'Active products',
    metricValue: '1,284',
    metricMeta: '38 need review',
    stats: [
      { label: 'Catalog value', value: '$2.4M', trend: '+6.6%', icon: DollarSign },
      { label: 'In stock', value: '86%', trend: '+3.4%', icon: Package },
      { label: 'Low stock', value: '32', trend: '8 urgent', icon: CalendarClock },
      { label: 'Top sellers', value: '148', trend: '+10.2%', icon: TrendingUp },
    ],
    tableTitle: 'Product catalog',
    tableEyebrow: 'Inventory',
    columns: ['SKU', 'Product', 'Category', 'Stock', 'Status'],
    statusColumn: 4,
    rows: [
      ['PRD-204', 'Desk Hub Pro', 'Hardware', '124', 'In stock'],
      ['PRD-318', 'Smart Dock', 'Hardware', '32', 'Low stock'],
      ['PRD-441', 'Cloud License', 'Software', '0', 'Backorder'],
      ['PRD-509', 'Analytics Seat', 'Subscription', '86', 'In stock'],
    ],
    sideTitle: 'Catalog actions',
    sideItems: [
      { label: 'Price updates', value: '14' },
      { label: 'Missing images', value: '6' },
      { label: 'Vendor reviews', value: '11' },
    ],
  },
  reports: {
    eyebrow: 'Executive reporting',
    title: 'Reports',
    search: 'Search reports',
    action: 'Schedule report',
    icon: FileBarChart,
    heroTitle: 'Prepare recurring reports for sales, finance, and operations.',
    heroText:
      'Track report freshness, ownership, and scheduled delivery from a single reporting workspace.',
    metricLabel: 'On-time delivery',
    metricValue: '98.1%',
    metricMeta: '12 scheduled today',
    stats: [
      { label: 'Published', value: '248', trend: '+7.2%', icon: FileBarChart },
      { label: 'Scheduled', value: '42', trend: '+5.1%', icon: CalendarClock },
      { label: 'Recipients', value: '1,820', trend: '+12.6%', icon: Users },
      { label: 'Exports', value: '6,104', trend: '+9.4%', icon: Send },
    ],
    tableTitle: 'Report library',
    tableEyebrow: 'Documents',
    columns: ['Report', 'Owner', 'Cadence', 'Status', 'Last sent'],
    statusColumn: 3,
    rows: [
      ['Revenue summary', 'Finance', 'Weekly', 'Active', 'Jun 3, 2026'],
      ['Customer health', 'Success', 'Weekly', 'Active', 'Jun 2, 2026'],
      ['Inventory risk', 'Operations', 'Daily', 'Review', 'Jun 3, 2026'],
      ['Campaign ROI', 'Marketing', 'Monthly', 'Draft', 'May 31, 2026'],
    ],
    sideTitle: 'Delivery queue',
    sideItems: [
      { label: 'Due today', value: '12' },
      { label: 'Needs approval', value: '5' },
      { label: 'Draft reports', value: '18' },
    ],
  },
};

function AuthActions({ onHomeClick, onLoginClick, onSignupClick }) {
  return (
    <div className="topbar-auth" aria-label="Authentication actions">
      <button type="button" className="auth-button" onClick={onHomeClick}>
        <Home size={16} />
        Home
      </button>
      <button type="button" className="auth-button" onClick={onLoginClick}>
        Login
      </button>
      <button type="button" className="auth-button auth-button-primary" onClick={onSignupClick}>
        Signup
      </button>
    </div>
  );
}

function ChartsSection() {
  const maxRevenue = Math.max(...revenueChart.map((item) => item.value));
  const donutGradient = segmentChart
    .reduce(
      (parts, segment) => {
        const nextStart = parts.offset;
        const nextEnd = parts.offset + segment.value;

        return {
          offset: nextEnd,
          values: [
            ...parts.values,
            `${segment.color} ${nextStart}% ${nextEnd}%`,
          ],
        };
      },
      { offset: 0, values: [] },
    )
    .values.join(', ');

  return (
    <section className="charts-section" aria-label="Dashboard charts">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Trends</p>
          <h2>Charts</h2>
        </div>
        <button type="button">Refresh</button>
      </div>

      <div className="charts-grid">
        <article className="panel chart-panel chart-panel-wide">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Revenue</p>
              <h2>Monthly growth</h2>
            </div>
            <span className="chart-badge">+18.4%</span>
          </div>

          <div className="line-chart" aria-label="Monthly revenue growth chart">
            {revenueChart.map((item, index) => (
              <div className="line-chart-point" key={item.label}>
                <span
                  className="line-chart-dot"
                  style={{
                    bottom: `${(item.value / maxRevenue) * 100}%`,
                    left: `${(index / (revenueChart.length - 1)) * 100}%`,
                  }}
                />
              </div>
            ))}
          </div>

          <div className="chart-axis">
            {revenueChart.map((item) => (
              <span key={item.label}>{item.label}</span>
            ))}
          </div>
        </article>

        <article className="panel chart-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Channels</p>
              <h2>Traffic mix</h2>
            </div>
            <BarChart3 size={20} />
          </div>

          <div className="bar-chart" aria-label="Traffic channel bar chart">
            {channelChart.map((item) => (
              <div className="bar-chart-row" key={item.label}>
                <span>{item.label}</span>
                <div>
                  <span style={{ width: `${item.value}%` }} />
                </div>
                <strong>{item.value}%</strong>
              </div>
            ))}
          </div>
        </article>

        <article className="panel chart-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Customers</p>
              <h2>Segment share</h2>
            </div>
            <PieChart size={20} />
          </div>

          <div className="donut-chart-wrap">
            <div
              className="donut-chart"
              style={{ background: `conic-gradient(${donutGradient})` }}
              aria-label="Customer segment donut chart"
            >
              <span>100%</span>
            </div>
            <div className="donut-legend">
              {segmentChart.map((segment) => (
                <div key={segment.label}>
                  <span style={{ background: segment.color }} />
                  <strong>{segment.label}</strong>
                  <em>{segment.value}%</em>
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

function DashboardPage({ onHomeClick, onLoginClick, onSignupClick }) {
  return (
    <>
        <header className="topbar">
          <div>
            <p className="eyebrow">Overview</p>
            <h1>Dashboard</h1>
          </div>

          <div className="topbar-actions">
            <label className="search-box">
              <Search size={18} />
              <input type="search" placeholder="Search" />
            </label>
            <button type="button" className="icon-button" aria-label="Notifications">
              <Bell size={20} />
            </button>
            <AuthActions
              onHomeClick={onHomeClick}
              onLoginClick={onLoginClick}
              onSignupClick={onSignupClick}
            />
          </div>
        </header>

        <section
          className="hero-section"
          style={{ backgroundImage: `url(${heroImage})` }}
          aria-label="Dashboard summary"
        >
          <div className="hero-content">
            <p className="hero-kicker">Business command center</p>
            <h2>Track performance, revenue, and customer activity in one view.</h2>
            <p>
              Monitor the numbers that matter most with a clear overview built
              for daily admin decisions.
            </p>
            <div className="hero-actions">
              <button type="button" className="primary-action">
                View reports
              </button>
              <button type="button" className="secondary-action">
                Manage orders
              </button>
            </div>
          </div>

          <div className="hero-metrics" aria-label="Hero metrics">
            <div>
              <span>Conversion</span>
              <strong>18.6%</strong>
            </div>
            <div>
              <span>Open tasks</span>
              <strong>42</strong>
            </div>
          </div>
        </section>

        <section className="stats-grid" aria-label="Dashboard stats">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <article className="stat-card" key={item.label}>
                <div className="stat-icon">
                  <Icon size={20} />
                </div>
                <div>
                  <p>{item.label}</p>
                  <strong>{item.value}</strong>
                  <span>{item.trend}</span>
                </div>
              </article>
            );
          })}
        </section>

        <section className="dashboard-cards-section" aria-label="Dashboard cards">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Snapshot</p>
              <h2>Dashboard cards</h2>
            </div>
            <button type="button">Customize</button>
          </div>

          <div className="dashboard-cards-grid">
            {dashboardCards.map((card) => {
              const Icon = card.icon;

              return (
                <article className={`dashboard-card ${card.tone}`} key={card.title}>
                  <div className="dashboard-card-top">
                    <span className="dashboard-card-icon">
                      <Icon size={20} />
                    </span>
                    <span className="dashboard-card-trend">{card.trend}</span>
                  </div>
                  <p>{card.title}</p>
                  <strong>{card.value}</strong>
                  <span>{card.label}</span>
                </article>
              );
            })}
          </div>
        </section>

        <ChartsSection />

        <section className="cards-section" aria-label="Operations cards">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Operations</p>
              <h2>Priority cards</h2>
            </div>
            <button type="button">View all</button>
          </div>

          <div className="cards-grid">
            {cards.map((card) => {
              const Icon = card.icon;

              return (
                <article className="info-card" key={card.title}>
                  <div className="info-card-header">
                    <div className="info-card-icon">
                      <Icon size={20} />
                    </div>
                    <span>{card.meta}</span>
                  </div>

                  <h3>{card.title}</h3>
                  <p>{card.description}</p>

                  <div className="card-footer">
                    <strong>{card.value}</strong>
                    <span>{card.progress}%</span>
                  </div>
                  <div
                    className="progress-track"
                    aria-label={`${card.title} progress ${card.progress}%`}
                  >
                    <span style={{ width: `${card.progress}%` }} />
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="tables-section" aria-label="Dashboard tables">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Records</p>
              <h2>Tables</h2>
            </div>
            <button type="button">Export all</button>
          </div>

          <div className="tables-grid">
            <article className="panel table-panel table-panel-wide">
              <div className="panel-header">
                <div>
                  <p className="eyebrow">Sales</p>
                  <h2>Recent orders</h2>
                </div>
                <button type="button">Export</button>
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Customer</th>
                      <th>Status</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order.id}>
                        <td>{order.id}</td>
                        <td>{order.customer}</td>
                        <td>
                          <span className={`status ${order.status.toLowerCase()}`}>
                            {order.status}
                          </span>
                        </td>
                        <td>{order.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            <article className="panel table-panel">
              <div className="panel-header">
                <div>
                  <p className="eyebrow">Customers</p>
                  <h2>Top customers</h2>
                </div>
                <button type="button">View</button>
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Plan</th>
                      <th>Orders</th>
                      <th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topCustomers.map((customer) => (
                      <tr key={customer.name}>
                        <td>{customer.name}</td>
                        <td>{customer.plan}</td>
                        <td>{customer.orders}</td>
                        <td>{customer.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            <article className="panel table-panel">
              <div className="panel-header">
                <div>
                  <p className="eyebrow">Inventory</p>
                  <h2>Stock status</h2>
                </div>
                <button type="button">Update</button>
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>SKU</th>
                      <th>Product</th>
                      <th>Stock</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inventoryItems.map((item) => (
                      <tr key={item.sku}>
                        <td>{item.sku}</td>
                        <td>{item.product}</td>
                        <td>{item.stock}</td>
                        <td>
                          <span
                            className={`status ${item.status
                              .toLowerCase()
                              .replace(' ', '-')}`}
                          >
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          </div>
        </section>
    </>
  );
}

function CustomersPage({ onHomeClick, onLoginClick, onSignupClick }) {
  return (
    <>
      <header className="topbar">
        <div>
          <p className="eyebrow">Customer management</p>
          <h1>Customers</h1>
        </div>

        <div className="topbar-actions">
          <label className="search-box">
            <Search size={18} />
            <input type="search" placeholder="Search customers" />
          </label>
          <button type="button" className="primary-action page-action">
            <UserPlus size={18} />
            Add customer
          </button>
          <AuthActions
            onHomeClick={onHomeClick}
            onLoginClick={onLoginClick}
            onSignupClick={onSignupClick}
          />
        </div>
      </header>

      <section className="customer-hero" aria-label="Customer overview">
        <div>
          <p className="eyebrow">Retention overview</p>
          <h2>High-value accounts are growing across every active segment.</h2>
          <p>
            Track health, plan mix, contact coverage, and revenue movement from one
            customer workspace.
          </p>
        </div>

        <div className="customer-hero-metric">
          <span>Retention</span>
          <strong>94.2%</strong>
          <small>+3.6% from last month</small>
        </div>
      </section>

      <section className="customer-stats-grid" aria-label="Customer stats">
        {customerStats.map((item) => {
          const Icon = item.icon;

          return (
            <article className="stat-card" key={item.label}>
              <div className="stat-icon">
                <Icon size={20} />
              </div>
              <div>
                <p>{item.label}</p>
                <strong>{item.value}</strong>
                <span>{item.trend}</span>
              </div>
            </article>
          );
        })}
      </section>

      <section className="customer-layout" aria-label="Customer details">
        <article className="panel customer-table-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Directory</p>
              <h2>Customer list</h2>
            </div>
            <button type="button">Export</button>
          </div>

          <div className="table-wrap">
            <table className="customer-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Contact</th>
                  <th>Plan</th>
                  <th>Status</th>
                  <th>Orders</th>
                  <th>Spent</th>
                  <th>Last order</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((customer) => (
                  <tr key={customer.email}>
                    <td>
                      <div className="customer-cell">
                        <span className="customer-avatar">
                          {customer.name
                            .split(' ')
                            .map((part) => part[0])
                            .join('')}
                        </span>
                        <div>
                          <strong>{customer.name}</strong>
                          <span>{customer.company}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="contact-stack">
                        <span>
                          <Mail size={14} />
                          {customer.email}
                        </span>
                        <span>
                          <Phone size={14} />
                          {customer.phone}
                        </span>
                        <span>
                          <MapPin size={14} />
                          {customer.location}
                        </span>
                      </div>
                    </td>
                    <td>{customer.plan}</td>
                    <td>
                      <span
                        className={`status ${customer.status
                          .toLowerCase()
                          .replace(' ', '-')}`}
                      >
                        {customer.status}
                      </span>
                    </td>
                    <td>{customer.orders}</td>
                    <td>{customer.spent}</td>
                    <td>{customer.lastOrder}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <aside className="customer-sidebar" aria-label="Customer segments">
          <article className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Segments</p>
                <h2>Plan mix</h2>
              </div>
            </div>

            <div className="segment-list">
              {customerSegments.map((segment) => (
                <div className="segment-item" key={segment.name}>
                  <div className="segment-heading">
                    <div>
                      <strong>{segment.name}</strong>
                      <span>{segment.count}</span>
                    </div>
                    <strong>{segment.revenue}</strong>
                  </div>
                  <div
                    className="progress-track"
                    aria-label={`${segment.name} share ${segment.share}%`}
                  >
                    <span style={{ width: `${segment.share}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="panel customer-note-panel">
            <p className="eyebrow">Focus list</p>
            <h2>Accounts to review</h2>
            <p>
              Follow up with at-risk accounts, confirm renewal owners, and review
              open support tickets before the end of the week.
            </p>
            <button type="button">Open review queue</button>
          </article>
        </aside>
      </section>
    </>
  );
}

function AnalyticsPage({ onHomeClick, onLoginClick, onSignupClick }) {
  const page = pageDetails.analytics;
  const maxRevenue = Math.max(...revenueChart.map((item) => item.value));

  return (
    <>
      <header className="topbar">
        <div>
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>Analytics</h1>
        </div>

        <div className="topbar-actions">
          <label className="search-box">
            <Search size={18} />
            <input type="search" placeholder={page.search} />
          </label>
          <button type="button" className="primary-action page-action">
            <BarChart3 size={18} />
            {page.action}
          </button>
          <AuthActions
            onHomeClick={onHomeClick}
            onLoginClick={onLoginClick}
            onSignupClick={onSignupClick}
          />
        </div>
      </header>

      <section className="analytics-hero" aria-label="Analytics overview">
        <div>
          <p className="eyebrow">Live performance</p>
          <h2>See growth, conversion, and channel quality in one focused layout.</h2>
          <p>
            Compare traffic movement, pipeline health, and customer acquisition signals
            before teams commit their next campaign budget.
          </p>
        </div>

        <div className="analytics-score-card">
          <span>Forecast accuracy</span>
          <strong>91.8%</strong>
          <small>+5.2% this quarter</small>
        </div>
      </section>

      <section className="analytics-kpi-grid" aria-label="Analytics KPIs">
        {page.stats.map((item) => {
          const Icon = item.icon;

          return (
            <article className="stat-card" key={item.label}>
              <div className="stat-icon">
                <Icon size={20} />
              </div>
              <div>
                <p>{item.label}</p>
                <strong>{item.value}</strong>
                <span>{item.trend}</span>
              </div>
            </article>
          );
        })}
      </section>

      <section className="analytics-layout" aria-label="Analytics charts">
        <article className="panel analytics-main-chart">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Revenue trend</p>
              <h2>Monthly performance</h2>
            </div>
            <span className="chart-badge">+18.4%</span>
          </div>

          <div className="line-chart analytics-line-chart" aria-label="Analytics revenue trend chart">
            {revenueChart.map((item, index) => (
              <div className="line-chart-point" key={item.label}>
                <span
                  className="line-chart-dot"
                  style={{
                    bottom: `${(item.value / maxRevenue) * 100}%`,
                    left: `${(index / (revenueChart.length - 1)) * 100}%`,
                  }}
                />
              </div>
            ))}
          </div>

          <div className="chart-axis">
            {revenueChart.map((item) => (
              <span key={item.label}>{item.label}</span>
            ))}
          </div>
        </article>

        <aside className="analytics-side-stack">
          <article className="panel chart-panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Acquisition</p>
                <h2>Channel mix</h2>
              </div>
              <BarChart3 size={20} />
            </div>

            <div className="bar-chart" aria-label="Analytics channel mix chart">
              {channelChart.map((item) => (
                <div className="bar-chart-row" key={item.label}>
                  <span>{item.label}</span>
                  <div>
                    <span style={{ width: `${item.value}%` }} />
                  </div>
                  <strong>{item.value}%</strong>
                </div>
              ))}
            </div>
          </article>

          <article className="panel analytics-funnel-panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Funnel</p>
                <h2>Conversion path</h2>
              </div>
              <Target size={20} />
            </div>

            <div className="funnel-list">
              {analyticsFunnel.map((item) => (
                <div className="funnel-item" key={item.label}>
                  <div>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                  <div className="progress-track">
                    <span style={{ width: `${item.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </article>
        </aside>
      </section>

      <section className="analytics-bottom-grid" aria-label="Analytics details">
        <article className="panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Insights</p>
              <h2>Decision signals</h2>
            </div>
            <LineChart size={20} />
          </div>

          <div className="insight-grid">
            {analyticsInsights.map((item) => (
              <div className="insight-item" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
                <p>{item.meta}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="panel analytics-table-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">{page.tableEyebrow}</p>
              <h2>{page.tableTitle}</h2>
            </div>
            <button type="button">Export</button>
          </div>

          <div className="table-wrap">
            <table className="business-table">
              <thead>
                <tr>
                  {page.columns.map((column) => (
                    <th key={column}>{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {page.rows.map((row) => (
                  <tr key={row.join('-')}>
                    {row.map((cell) => (
                      <td key={`${row[0]}-${cell}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </section>
    </>
  );
}

function BusinessPage({ onHomeClick, onLoginClick, onSignupClick, page }) {
  const PageIcon = page.icon;

  return (
    <>
      <header className="topbar">
        <div>
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>{page.title}</h1>
        </div>

        <div className="topbar-actions">
          <label className="search-box">
            <Search size={18} />
            <input type="search" placeholder={page.search} />
          </label>
          <button type="button" className="primary-action page-action">
            <PageIcon size={18} />
            {page.action}
          </button>
          <AuthActions
            onHomeClick={onHomeClick}
            onLoginClick={onLoginClick}
            onSignupClick={onSignupClick}
          />
        </div>
      </header>

      <section className="business-hero" aria-label={`${page.title} overview`}>
        <div>
          <p className="eyebrow">{page.eyebrow}</p>
          <h2>{page.heroTitle}</h2>
          <p>{page.heroText}</p>
        </div>

        <div className="business-hero-card">
          <span>{page.metricLabel}</span>
          <strong>{page.metricValue}</strong>
          <small>{page.metricMeta}</small>
        </div>
      </section>

      <section className="business-stats-grid" aria-label={`${page.title} stats`}>
        {page.stats.map((item) => {
          const Icon = item.icon;

          return (
            <article className="stat-card" key={item.label}>
              <div className="stat-icon">
                <Icon size={20} />
              </div>
              <div>
                <p>{item.label}</p>
                <strong>{item.value}</strong>
                <span>{item.trend}</span>
              </div>
            </article>
          );
        })}
      </section>

      <section className="business-layout" aria-label={`${page.title} details`}>
        <article className="panel business-table-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">{page.tableEyebrow}</p>
              <h2>{page.tableTitle}</h2>
            </div>
            <button type="button">Export</button>
          </div>

          <div className="table-wrap">
            <table className="business-table">
              <thead>
                <tr>
                  {page.columns.map((column) => (
                    <th key={column}>{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {page.rows.map((row) => (
                  <tr key={row.join('-')}>
                    {row.map((cell, index) => (
                      <td key={`${row[0]}-${cell}`}>
                        {index === page.statusColumn ? (
                          <span
                            className={`status ${cell
                              .toLowerCase()
                              .replace(' ', '-')}`}
                          >
                            {cell}
                          </span>
                        ) : (
                          cell
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <aside className="business-sidebar">
          <article className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Summary</p>
                <h2>{page.sideTitle}</h2>
              </div>
            </div>

            <div className="summary-list">
              {page.sideItems.map((item) => (
                <div className="summary-item" key={item.label}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </article>

          <article className="panel mini-chart-panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Trend</p>
                <h2>Weekly movement</h2>
              </div>
              <PieChart size={20} />
            </div>

            <div className="mini-chart" aria-label={`${page.title} weekly movement`}>
              {[48, 64, 52, 76, 68, 88, 74].map((height, index) => (
                <span
                  key={`${page.title}-${height}-${index}`}
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="chart-caption">
              <LineChart size={16} />
              <span>Momentum is above the 30-day baseline.</span>
            </div>
          </article>
        </aside>
      </section>
    </>
  );
}

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [authView, setAuthView] = useState(null);
  const visiblePage =
    activePage === 'customers' || pageDetails[activePage] ? activePage : 'dashboard';
  const navigateHome = () => {
    setActivePage('dashboard');
    setAuthView(null);
  };

  if (authView === 'login') {
    return (
      <Login
        onLogin={() => setAuthView(null)}
        onHome={navigateHome}
        onShowRegister={() => setAuthView('register')}
      />
    );
  }

  if (authView === 'register') {
    return (
      <Register
        onLogin={() => setAuthView(null)}
        onHome={navigateHome}
        onShowLogin={() => setAuthView('login')}
      />
    );
  }

  return (
    <main className="dashboard-shell">
      <Navbar activePage={visiblePage} onNavigate={setActivePage} />

      <section className="content">
        {visiblePage === 'customers' && (
          <CustomersPage
            onHomeClick={navigateHome}
            onLoginClick={() => setAuthView('login')}
            onSignupClick={() => setAuthView('register')}
          />
        )}
        {visiblePage === 'analytics' && (
          <AnalyticsPage
            onHomeClick={navigateHome}
            onLoginClick={() => setAuthView('login')}
            onSignupClick={() => setAuthView('register')}
          />
        )}
        {visiblePage === 'dashboard' && (
          <DashboardPage
            onHomeClick={navigateHome}
            onLoginClick={() => setAuthView('login')}
            onSignupClick={() => setAuthView('register')}
          />
        )}
        {pageDetails[visiblePage] && visiblePage !== 'analytics' && (
          <BusinessPage
            onHomeClick={navigateHome}
            onLoginClick={() => setAuthView('login')}
            onSignupClick={() => setAuthView('register')}
            page={pageDetails[visiblePage]}
          />
        )}
      </section>
    </main>
  );
}

export default App;
