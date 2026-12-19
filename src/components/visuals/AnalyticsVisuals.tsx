import { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

const WEEKLY_DATA = [
  { day: 'Mon', users: 540, sessions: 680, conversions: 18 },
  { day: 'Tue', users: 620, sessions: 790, conversions: 24 },
  { day: 'Wed', users: 590, sessions: 740, conversions: 21 },
  { day: 'Thu', users: 710, sessions: 910, conversions: 31 },
  { day: 'Fri', users: 840, sessions: 1090, conversions: 38 },
  { day: 'Sat', users: 690, sessions: 860, conversions: 27 },
  { day: 'Sun', users: 610, sessions: 750, conversions: 23 },
];

const MONTHLY_DATA = [
  { day: 'Wk 1', users: 3420, sessions: 4380, conversions: 122 },
  { day: 'Wk 2', users: 4180, sessions: 5320, conversions: 158 },
  { day: 'Wk 3', users: 3910, sessions: 4990, conversions: 149 },
  { day: 'Wk 4', users: 4600, sessions: 5820, conversions: 182 },
];

const TRAFFIC_CHANNELS = [
  { channel: 'Organic Search', share: 36, sessions: 4320, cr: '4.1%', orders: 177 },
  { channel: 'Social Media', share: 28, sessions: 3360, cr: '1.8%', orders: 60 },
  { channel: 'Paid Ads', share: 18, sessions: 2160, cr: '3.2%', orders: 69 },
  { channel: 'Direct Traffic', share: 12, sessions: 1440, cr: '3.9%', orders: 56 },
  { channel: 'Referral', share: 6, sessions: 720, cr: '2.9%', orders: 21 },
];

export function AnalyticsTrafficSources() {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h5 className="font-display font-bold text-sm text-slate-900 dark:text-white">
          Sample Monthly Traffic Share by Source
        </h5>
        <span className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400">
          Illustrative Example Data
        </span>
      </div>
      <div className="space-y-3">
        {TRAFFIC_CHANNELS.map((c) => (
          <div key={c.channel}>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-medium text-slate-800 dark:text-slate-200">{c.channel}</span>
              <span className="font-mono tabular-nums text-slate-600 dark:text-slate-400">
                {c.share}% · {c.sessions.toLocaleString()} sessions
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-slate-100 dark:bg-[#17253D] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#4F46E5] to-[#3B82F6]"
                style={{ width: `${c.share * 2.2}%`, maxWidth: '100%' }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AnalyticsGa4Dashboard() {
  const [range, setRange] = useState<'7d' | '30d'>('7d');
  const data = range === '7d' ? WEEKLY_DATA : MONTHLY_DATA;
  const kpis =
    range === '7d'
      ? [
          { label: 'Users', value: '4,600' },
          { label: 'Sessions', value: '5,820' },
          { label: 'Engagement Rate', value: '68.4%' },
          { label: 'Conversion Rate', value: '3.1%' },
        ]
      : [
          { label: 'Users', value: '16,110' },
          { label: 'Sessions', value: '20,510' },
          { label: 'Engagement Rate', value: '70.2%' },
          { label: 'Conversion Rate', value: '3.0%' },
        ];

  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h5 className="font-display font-bold text-sm text-slate-900 dark:text-white">
            Sample GA4 Acquisition Overview
          </h5>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Illustrative Example — Educational sample dataset (not real business performance data)
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-[#17253D] p-1">
          <button
            type="button"
            onClick={() => setRange('7d')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              range === '7d'
                ? 'bg-white dark:bg-[#2563EB] text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Last 7 Days
          </button>
          <button
            type="button"
            onClick={() => setRange('30d')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              range === '30d'
                ? 'bg-white dark:bg-[#2563EB] text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Last 30 Days
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-lg border border-slate-200 dark:border-[#1D2B44] bg-slate-50 dark:bg-[#131F38] p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">{k.label}</div>
            <div className="font-mono font-semibold text-lg text-slate-900 dark:text-white tabular-nums mt-0.5">
              {k.value}
            </div>
          </div>
        ))}
      </div>

      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="ga4Area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366F1" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0F172A',
                border: '1px solid #334155',
                borderRadius: 8,
                fontSize: 12,
                color: '#F1F5F9',
              }}
            />
            <Area type="monotone" dataKey="sessions" name="Sessions" stroke="#6366F1" strokeWidth={2.5} fill="url(#ga4Area)" />
            <Area type="monotone" dataKey="users" name="Users" stroke="#38BDF8" strokeWidth={2} fill="none" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function AnalyticsChannelRoi() {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h5 className="font-display font-bold text-sm text-slate-900 dark:text-white">
          Sample Orders vs. Traffic Efficiency
        </h5>
        <span className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400">
          Illustrative Example Data
        </span>
      </div>
      <div className="h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={TRAFFIC_CHANNELS} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
            <XAxis dataKey="channel" tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0F172A',
                border: '1px solid #334155',
                borderRadius: 8,
                fontSize: 12,
                color: '#F1F5F9',
              }}
            />
            <Bar dataKey="orders" name="Sample Orders" fill="#6366F1" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-slate-600 dark:text-slate-400">
        Notice that Organic Search delivers nearly triple the completed orders of Social Media despite only slightly higher raw sessions—illustrating strong buyer search intent.
      </p>
    </div>
  );
}

export function AnalyticsFunnelChart() {
  const funnel = [
    { step: 'Product Viewed', users: 5200 },
    { step: 'Added to Cart', users: 1180 },
    { step: 'Started Checkout', users: 540 },
    { step: 'Purchased', users: 290 },
  ];
  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h5 className="font-display font-bold text-sm text-slate-900 dark:text-white">
          Sample Funnel Drop-Off Report
        </h5>
        <span className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400">
          Illustrative Example Data
        </span>
      </div>
      <div className="space-y-3">
        {funnel.map((f) => (
          <div key={f.step}>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-800 dark:text-slate-200 font-medium">{f.step}</span>
              <span className="font-mono tabular-nums text-slate-600 dark:text-slate-400">
                {f.users.toLocaleString()} users ({Math.round((f.users / 5200) * 100)}%)
              </span>
            </div>
            <div className="h-3 rounded-full bg-slate-100 dark:bg-[#17253D] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#6366F1]"
                style={{ width: `${(f.users / 5200) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
