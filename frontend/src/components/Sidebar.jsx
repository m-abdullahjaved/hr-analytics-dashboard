import { NavLink } from 'react-router-dom';

const navSections = [
  {
    label: 'Summary',
    items: [{ to: '/', label: 'Overview', end: true }],
  },
  {
    label: 'Analytics',
    items: [
      { to: '/headcount', label: 'Headcount' },
      { to: '/attrition', label: 'Attrition' },
      { to: '/hiring', label: 'Hiring' },
      { to: '/diversity', label: 'Diversity' },
      { to: '/satisfaction', label: 'Satisfaction' },
    ],
  },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h1 className="sidebar-title">People</h1>
        <p className="sidebar-subtitle">Analytics dashboard</p>
      </div>

      {navSections.map((section) => (
        <div key={section.label} className="sidebar-section">
          <p className="sidebar-section-label">{section.label}</p>
          <nav className="sidebar-nav" aria-label={section.label}>
            {section.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  isActive ? 'sidebar-link active' : 'sidebar-link'
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      ))}

      <div className="sidebar-footer">
        <a className="sidebar-cta" href="/api/health" target="_blank" rel="noreferrer">
          API status
        </a>
      </div>
    </aside>
  );
}
