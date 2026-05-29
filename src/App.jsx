import { useState } from 'react';
import {
  Activity,
  Bell,
  CheckCircle2,
  DollarSign,
  MessageSquare,
  Search,
  Send,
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

const recentOrders = [
  { id: '#1024', customer: 'Avery Stone', status: 'Paid', amount: '$240.00' },
  { id: '#1025', customer: 'Mira Patel', status: 'Pending', amount: '$118.50' },
  { id: '#1026', customer: 'Noah Reed', status: 'Paid', amount: '$420.25' },
  { id: '#1027', customer: 'Lina Chen', status: 'Review', amount: '$89.99' },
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

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authView, setAuthView] = useState('login');

  if (!isAuthenticated) {
    if (authView === 'register') {
      return (
        <Register
          onLogin={() => setIsAuthenticated(true)}
          onShowLogin={() => setAuthView('login')}
        />
      );
    }

    return (
      <Login
        onLogin={() => setIsAuthenticated(true)}
        onShowRegister={() => setAuthView('register')}
      />
    );
  }

  return (
    <main className="dashboard-shell">
      <Navbar />

      <section className="content">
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

        <section className="panel">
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
        </section>
      </section>
    </main>
  );
}

export default App;
