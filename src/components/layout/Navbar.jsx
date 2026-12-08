import { Link, NavLink } from 'react-router-dom';
import { Zap, LogOut } from 'lucide-react';
import { NAV_ITEMS, ADMIN_NAV_ITEMS } from '../../constants';
import { useAuth } from '../../context/AuthContext';
import { getInitials } from '../../utils/formatters';

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const items = isAdmin ? [...NAV_ITEMS, ...ADMIN_NAV_ITEMS] : NAV_ITEMS;
  return (
    <header className="app-header">
      <Link to="/home" className="wordmark"><Zap aria-hidden="true" />FinanceIQ</Link>
      <nav aria-label="Main navigation" className="tab-strip">
        {items.map(item => <NavLink key={item.path} to={item.path}>{item.label}</NavLink>)}
      </nav>
      <div className="flex items-center gap-2">
        <Link to="/settings" className="avatar" aria-label="Account settings">{getInitials(user?.name || user?.email)}</Link>
        <button className="logout" aria-label="Sign out" onClick={logout}><LogOut size={18} /></button>
      </div>
    </header>
  );
}
