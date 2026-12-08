import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Bus, Coffee, House, ShoppingBag, Sparkles, Utensils } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

const purchases = [
  { label: 'Monthly rent', category: 'Rent', amount: 18000, icon: House, color: '#781909' },
  { label: 'Groceries', category: 'Food', amount: 6700, icon: Utensils, color: '#d94b12' },
  { label: 'Cafés and dining', category: 'Food', amount: 1800, icon: Coffee, color: '#d94b12' },
  { label: 'Clothing', category: 'Shopping', amount: 7250, icon: ShoppingBag, color: '#ee9350' },
  { label: 'Metro and cabs', category: 'Transport', amount: 4500, icon: Bus, color: '#f5c699' },
];

const categories = [...new Set(purchases.map(item => item.category))];
const total = items => items.reduce((sum, item) => sum + item.amount, 0);
const spend = total(purchases);

function TransactionsDemo() {
  const [filter, setFilter] = useState('All');
  const rows = purchases.filter(item => filter === 'All' || item.category === filter);
  return (
    <section className="tour-row" id="transactions">
      <div className="tour-copy">
        <h2>From a rent payment to a cup of coffee.</h2>
        <p>Use the Transactions tab to search descriptions or filter by category. Try Food in this sample to see how groceries and dining add up.</p>
      </div>
      <div className="tour-paper">
        <div className="tour-line">
          <strong>June expenses</strong>
          <select aria-label="Filter sample expenses" value={filter} onChange={event => setFilter(event.target.value)}>
            {['All', ...categories].map(category => <option key={category}>{category}</option>)}
          </select>
        </div>
        <p className="tour-total" aria-live="polite">{formatCurrency(total(rows))}</p>
        {rows.map(({label, amount, icon: Icon}) => (
          <div className="tour-line purchase" key={label}>
            <Icon size={19} aria-hidden="true" /><span>{label}</span><strong>{formatCurrency(amount)}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

function BreakdownDemo() {
  let start = 0;
  const slices = categories.map(category => {
    const items = purchases.filter(item => item.category === category);
    const amount = total(items);
    const end = start + amount / spend * 100;
    const color = items[0].color;
    const segment = color + ' ' + start + '% ' + end + '%';
    start = end;
    return { category, amount, color, segment };
  });
  return (
    <section className="tour-row breakdown">
      <div className="tour-copy">
        <h2>Which category takes the biggest share?</h2>
        <p>In June’s example, rent accounts for 47% of expenses. Food comes next at 22%. Open Analytics to see your own breakdown and compare income with expenses over time.</p>
      </div>
      <div className="tour-paper">
        <div className="spend-ring" style={{ background: 'conic-gradient(' + slices.map(item => item.segment).join(',') + ')' }}>
          <div>June total<strong>{formatCurrency(spend)}</strong></div>
        </div>
        <dl className="spend-key">
          {slices.map(({category, amount, color}) => (
            <div key={category}><dt><i style={{ background: color }} />{category}</dt><dd>{formatCurrency(amount)}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const examples = [
  ['Why did savings increase?', 'You saved ₹8,650 more in June than in May. Income rose by ₹5,500 and spending fell by ₹3,150.'],
  ['How much went to food?', 'Food came to ₹8,500 in June. Groceries accounted for ₹6,700 and cafés and dining for ₹1,800.'],
  ['What did I spend outside rent?', 'After excluding ₹18,000 in rent, June expenses came to ₹20,250. Food was the largest remaining category.'],
];

function AssistantDemo() {
  const [selected, setSelected] = useState(0);
  return (
    <section className="tour-row tour-ai" id="assistant">
      <div className="tour-copy">
        <h2>Ask about the change behind a number.</h2>
        <p>Choose a sample question to see how FinanceIQ Copilot can explain a month’s spending in plain language.</p>
        <div className="tour-prompts">
          {examples.map(([question], index) => (
            <button key={question} aria-pressed={selected === index} onClick={() => setSelected(index)}>{question}</button>
          ))}
        </div>
      </div>
      <div className="tour-chat">
        <div className="tour-line"><Sparkles size={22} />FinanceIQ Copilot</div>
        <div aria-live="polite">
          <p>{examples[selected][0]}</p>
          <p>{examples[selected][1]}</p>
        </div>
      </div>
    </section>
  );
}

export default function HomeTour({ signedIn }) {
  return (
    <div className="home-tour">
      <TransactionsDemo />
      <BreakdownDemo />
      <AssistantDemo />
      <section className="tour-row tour-start" id="get-started">
        <div className="tour-copy">
          <h2>Your first month with FinanceIQ.</h2>
          <Link className="dark-pill" to={signedIn ? '/dashboard' : '/signup'}>
            {signedIn ? 'Open dashboard' : 'Create account'} <ArrowUpRight size={18} />
          </Link>
        </div>
        <div>
          <h3>Check your access</h3>
          <p>New accounts start as Viewers. Your administrator can grant Analyst access for reporting or Admin access to manage records.</p>
          <h3>Review your records</h3>
          <p>Start with income and recurring expenses. Check the dates, amounts and categories so each purchase appears in the right month.</p>
          <h3>Compare two months</h3>
          <p>Look at the difference between income and expenses. If savings changed, check which categories account for the shift.</p>
        </div>
      </section>
    </div>
  );
}
