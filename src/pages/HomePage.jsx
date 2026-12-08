import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { ArrowUpRight, ArrowDownLeft, Zap, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '../utils/formatters';
import HomeTour from './HomeTour';
import './home.css';

const months = [
  { name: 'January', income: 68000, expenses: 41200 },
  { name: 'February', income: 71000, expenses: 36700 },
  { name: 'March', income: 72000, expenses: 42100 },
  { name: 'April', income: 78500, expenses: 35200 },
  { name: 'May', income: 81000, expenses: 41400 },
  { name: 'June', income: 86500, expenses: 38250 },
];

const questions = [
  ['How do I track my spending?', 'Open Transactions to review your records. Search by description or filter by category to find purchases. Accounts with editing access can add new records there.'],
  ['What can I see in Analytics?', 'Compare monthly income and expenses, follow savings over time, and see how much each category contributes to your spending. The views available depend on your account role.'],
  ['What can I ask the AI assistant?', 'Try “Which category cost me the most this month?” or “How did my spending change since last month?” The assistant uses the financial records available to your account.'],
];

function SavingsPreview() {
  const [selected, setSelected] = useState(months.length - 1);
  const month = months[selected];
  const savings = months.map(item => item.income - item.expenses);
  const maximum = Math.max(...savings);

  return (
    <section className="savings-preview" id="preview" aria-label="Interactive example using sample data">
      <div className="preview-top"><h2>{month.name} savings</h2><span>Sample data</span></div>
      <p className="preview-value" aria-live="polite">{formatCurrency(savings[selected])}</p>
      <div className="month-bars" role="group" aria-label="Select a month">
        {months.map((item, index) => (
          <button key={item.name} onClick={() => setSelected(index)}
            aria-pressed={selected === index} aria-label={item.name + ' savings ' + formatCurrency(savings[index])}>
            <span style={{ height: (savings[index] / maximum) * 100 + '%' }} />
            {item.name.slice(0, 3)}
          </button>
        ))}
      </div>
      <dl className="preview-ledger">
        <div><dt><ArrowDownLeft size={16} />Income</dt><dd>{formatCurrency(month.income)}</dd></div>
        <div><dt><ArrowUpRight size={16} />Expenses</dt><dd>{formatCurrency(month.expenses)}</dd></div>
      </dl>
    </section>
  );
}

export default function HomePage({ redirectSignedIn = false }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;
  if (redirectSignedIn && isAuthenticated) return <Navigate to="/dashboard" replace />;

  return (
    <div className="app-frame home-page">
      <header className="app-header">
        <Link to="/home" className="wordmark"><Zap aria-hidden="true" />FinanceIQ</Link>
        <nav className="home-links" aria-label="Home navigation">
          <a href="#transactions">How it works</a><a href="#assistant">Copilot</a><a href="#questions">FAQs</a>
        </nav>
        <Link to={isAuthenticated ? "/dashboard" : "/login"} className="home-login">{isAuthenticated ? "Dashboard" : "Sign in"} <ArrowUpRight size={17} /></Link>
      </header>
      <main>
        <div className="home-hero">
          <div className="home-copy">
            <h1>See where<br />your money<br /><em>goes.</em></h1>
            <p>Track spending, compare months, and ask FinanceIQ about the purchases behind the numbers.</p>
            <Link to={isAuthenticated ? "/dashboard" : "/signup"} className="dark-pill">{isAuthenticated ? "Open dashboard" : "Create account"} <ArrowUpRight size={20} /></Link>
          </div>
          <SavingsPreview />
        </div>
        <HomeTour signedIn={isAuthenticated} />
        <section className="home-faq" id="questions">
          <h2>Common questions</h2>
          <div>{questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<ChevronDown size={20} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}</div>
        </section>
      </main>
    </div>
  );
}
