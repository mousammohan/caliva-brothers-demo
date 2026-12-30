'use client';
import { useState } from 'react';
const groups = {
  Orders: ['How do I track my order?', 'Can I change my address after ordering?'],
  Shipping: ['How long does delivery take?', 'Is shipping free across India?'],
  Returns: ['What is the 48-hour replacement?', 'How do exchanges work?'],
  Payment: ['Which payment methods are accepted?', 'Is prepaid checkout secure?'],
};
export default function Faq() {
  const [tab, setTab] = useState('Orders');
  return (
    <div className="page">
      <h1 className="display">FAQ</h1>
      <div className="tabs">{Object.keys(groups).map(g => (
        <button key={g} className={tab === g ? 'on' : ''} onClick={() => setTab(g)}>{g}</button>
      ))}</div>
      {groups[tab].map((q, i) => (
        <details key={q} className="accordion">
          <summary><span><span className="mono flame-text">0{i + 1} </span><span className="display">{q}</span></span><span>+</span></summary>
          <p>Placeholder answer for the base.</p>
        </details>
      ))}
    </div>
  );
}
