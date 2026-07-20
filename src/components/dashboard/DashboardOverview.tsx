/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  TrendingUp, 
  ShoppingBag, 
  Users, 
  Ticket, 
  Activity, 
  Play, 
  Square, 
  AlertTriangle, 
  Cpu, 
  CheckCircle,
  FileText,
  Clock,
  Sparkles,
  ShieldCheck,
  DollarSign,
  Receipt,
  Plus,
  Layers,
  Target,
  Mail,
  Send,
  Check,
  Sparkle,
  ArrowRight,
  Download,
  Percent,
  Megaphone
} from 'lucide-react';
import { useCore } from '../../providers/CoreProvider';
import { useSound } from '../../hooks/useSound';
import { GlassCard } from '../ui/Cards';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { triggerCelebration } from '../common/Celebrations';

export function DashboardOverview() {
  const { 
    orders, 
    products, 
    supportTickets, 
    systemLogs, 
    demoActive, 
    setDemoActive, 
    demoStats,
    addNotification,
    addSystemLog,
    setProducts,
    setOrders,
    promoBanner,
    setPromoBanner,
    coupons,
    addCoupon
  } = useCore();

  const { play } = useSound();

  // Primary subtab navigation state
  const [subTab, setSubTab] = useState<'overview' | 'ai' | 'finance' | 'marketing'>('overview');

  // --- AI INTELLIGENCE STATE ---
  const [prodNameInput, setProdNameInput] = useState('Sunset Quantum Fold Phone Pro');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedDesc, setGeneratedDesc] = useState<string | null>(null);
  const [generatedSpecs, setGeneratedSpecs] = useState<Record<string, string> | null>(null);
  const [aiQuery, setAiQuery] = useState('Predict display substrate supply bottlenecks for next quarter');
  const [isAnalysing, setIsAnalysing] = useState(false);
  const [aiReport, setAiReport] = useState<string | null>(null);
  const [selectedEmployeePaystub, setSelectedEmployeePaystub] = useState<any | null>(null);

  // --- MARKETING STATE ---
  const [campName, setCampName] = useState('AeroGlass Stereoscopic Launch');
  const [campChannel, setCampChannel] = useState<'Email' | 'SMS' | 'Push'>('Email');
  const [campBody, setCampBody] = useState('Pre-order the AeroGlass HUD today and receive 200 Loyalty credits!');
  const [campBudget, setCampBudget] = useState(5000);
  const [couponCodeInput, setCouponCodeInput] = useState('FLASH50');
  const [couponVal, setCouponVal] = useState(50);

  // --- FINANCE STATE ---
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<string | null>(null);
  const [refundOrderId, setRefundOrderId] = useState('');
  const [refundAmount, setRefundAmount] = useState(199);

  // Manual triggers
  const triggerManualSale = () => {
    play('checkout');
    const randomCust = 'David Lightman';
    const randomProd = products[Math.floor(Math.random() * products.length)];
    const price = Math.round(randomProd.price * (1 - randomProd.discount / 100));

    const newOrder = {
      id: `ord-man-${Math.floor(Math.random() * 9000) + 1000}`,
      customerName: randomCust,
      email: 'lightman@wopr.mil',
      items: [{ productId: randomProd.id, name: randomProd.name, price: randomProd.price, quantity: 1, image: randomProd.image }],
      total: price,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'pending' as const,
      shippingAddress: 'WOPR Norad Headquarters, CO',
      paymentMethod: 'Escrow Terminal Direct',
      timeline: [{ status: 'pending' as const, title: 'Direct Checkout Triggered', description: 'Manual presenting transaction logged.', timestamp: new Date().toLocaleTimeString() }]
    };

    setOrders(prev => [newOrder, ...prev]);
    addSystemLog('Storefront', 'success', `Manual presentation checkout: Sanskriti triggered purchase for ${randomProd.name} ($${price})`);
    addNotification('Manual Sale Triggered', `${randomCust} bought ${randomProd.name}!`, 'success');
    triggerCelebration('order_placed', 'Direct Admin Order Dispatched!', `Logged manual sale of $${price} for ${randomProd.name}.`);
  };

  const triggerManualLowStock = () => {
    play('warning');
    setProducts(prev => prev.map((p, i) => i === 0 ? { ...p, stock: 2 } : p));
    addSystemLog('Warehouse', 'warn', `Manual trigger: "${products[0]?.name || 'Flagship'}" stock inventory dropped below safety threshold (2 remaining).`);
    addNotification('Inventory Alarm', `Low stock safety hazard detected!`, 'warning');
    triggerCelebration('inventory_restocked', 'Low Stock Alarm!', 'First item dropped below safety minimum (2 remaining).');
  };

  const triggerManualSupportTkt = () => {
    play('notification');
    addSystemLog('CRM', 'warn', 'Manual trigger: Incoming support request trace launched from Sanskriti.');
    addNotification('CRM Alert', 'Support ticket trace queue updated.', 'warning');
  };

  // Run AI description generation
  const runAiDescriptionGenerator = () => {
    play('click');
    setIsGenerating(true);
    setGeneratedDesc(null);
    setGeneratedSpecs(null);

    setTimeout(() => {
      setIsGenerating(false);
      play('achievement');
      setGeneratedDesc(`"The ${prodNameInput} represents the zenith of custom silicon design and hand-curated composite carbon hulls. Incorporating a dynamic active acoustic cooling matrix alongside high-fidelity stereoscopic wave projection layers, this device bridges the gap between field engineering and administrative executive luxury."`);
      setGeneratedSpecs({
        'Acoustic Range': '10Hz - 48.0 kHz Spatial Spatial Stream',
        'Lens Calibration': 'Stereoscopic 2K HUD Hologram Matrix',
        'Graphene Shell': 'Aerospace Carbon Nanotubes, zero deflection',
        'Thermal Barrier': 'Programmatic active liquid helium vapor chamber'
      });
      addSystemLog('System', 'success', `AI Description and specifications computed for: ${prodNameInput}`);
      triggerCelebration('campaign_success', 'AI Specifications Generated!', `Successfully drafted copy specs for ${prodNameInput}.`);
    }, 1800);
  };

  // Launch marketing campaign
  const handleLaunchCampaignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!campName || !campBody) return;
    play('achievement');
    addSystemLog('Storefront', 'success', `Launched campaign "${campName}" via channel [${campChannel}] to 14,000 active nodes.`);
    addNotification('Campaign Launched', `Dispatched "${campName}" marketing packets.`, 'success');
    triggerCelebration('campaign_success', 'Marketing Campaign Dispatched!', `Channel [${campChannel}] active. Allocated budget: $${campBudget}.`);
    setCampName('');
    setCampBody('');
  };

  // Issue manual credit card refund
  const handleIssueRefundSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!refundOrderId) return;
    play('warning');
    addSystemLog('System', 'error', `Refund issued for order: ${refundOrderId}. Amount reversed: $${refundAmount}`);
    addNotification('Refund Processed', `Reversed $${refundAmount} for order ${refundOrderId}`, 'warning');
    triggerCelebration('revenue_goal', 'Financial Refund Audited', `Reversed $${refundAmount} to customer profile.`);
    setRefundOrderId('');
  };

  // Recharts Sales Data over last hours
  const HOURLY_SALES_DATA = [
    { hour: '00:00', sales: 4200, visitors: 80 },
    { hour: '04:00', sales: 3800, visitors: 65 },
    { hour: '08:00', sales: 7400, visitors: 110 },
    { hour: '12:00', sales: 12800, visitors: 195 },
    { hour: '16:00', sales: 14500, visitors: 220 },
    { hour: '20:00', sales: demoActive ? demoStats.totalRevenue : 18900, visitors: demoActive ? demoStats.visitors : 142 }
  ];

  // Recharts AI Demand forecast
  const DEMAND_FORECAST_DATA = [
    { name: 'July Week 1', actual: 42, predicted: 45 },
    { name: 'July Week 2', actual: 51, predicted: 48 },
    { name: 'July Week 3', actual: orders.length, predicted: 60 },
    { name: 'July Week 4', actual: 0, predicted: 78 },
    { name: 'August Week 1', actual: 0, predicted: 95 }
  ];

  const totalPendingTickets = supportTickets.filter(t => t.status === 'open').length;

  return (
    <div id="dashboard-overview-viewport" className="space-y-8 animate-fade-in pb-12 text-left">
      
      {/* Upper greetings */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-3xl text-stone-900 dark:text-white tracking-tight">Executive Management Hub</h1>
          <p className="text-xs text-stone-400 font-light mt-1">
            Real-time enterprise administrative console synced with active distribution node arrays.
          </p>
        </div>

        {/* Subtab selection row */}
        <div className="flex bg-stone-100 dark:bg-stone-900/60 p-1 rounded-2xl border border-stone-200/50 dark:border-stone-800/40">
          {(['overview', 'ai', 'finance', 'marketing'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => { play('click'); setSubTab(tab); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                subTab === tab 
                  ? 'bg-white dark:bg-stone-850 text-orange-500 shadow-xs' 
                  : 'text-stone-400 hover:text-stone-700 dark:hover:text-stone-200'
              }`}
            >
              {tab === 'overview' && 'Overview'}
              {tab === 'ai' && '🤖 AI Intelligence'}
              {tab === 'finance' && '💼 Finance & GST'}
              {tab === 'marketing' && '📢 Marketing Suite'}
            </button>
          ))}
        </div>
      </div>

      {/* ========================================== */}
      {/* SUB-TAB 1: EXECUTIVE OVERVIEW             */}
      {/* ========================================== */}
      {subTab === 'overview' && (
        <>
          {/* Executive KPI widgets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Metric 1: Revenue */}
            <div className="p-5 rounded-2xl border border-stone-200/60 dark:border-stone-850 bg-stone-50/50 dark:bg-neutral-900/10 flex items-center justify-between gap-4 overflow-hidden min-w-0">
              <div className="space-y-1 min-w-0 flex-1">
                <span className="text-[10px] font-mono font-bold text-stone-400 uppercase tracking-widest block truncate">Total Revenue</span>
                <span className="font-mono text-2xl font-black text-stone-900 dark:text-white block truncate">
                  ${demoActive ? demoStats.totalRevenue.toLocaleString() : '48,920'}
                </span>
                <span className="text-[9px] font-mono text-emerald-500 block font-semibold truncate">+18.4% vs last cycle</span>
              </div>
              <div className="p-3 rounded-xl bg-orange-600 border border-orange-500 text-white shadow-md shadow-orange-500/10 shrink-0 flex items-center justify-center">
                <TrendingUp size={18} />
              </div>
            </div>

            {/* Metric 2: Orders today */}
            <div className="p-5 rounded-2xl border border-stone-200/60 dark:border-stone-850 bg-stone-50/50 dark:bg-neutral-900/10 flex items-center justify-between gap-4 overflow-hidden min-w-0">
              <div className="space-y-1 min-w-0 flex-1">
                <span className="text-[10px] font-mono font-bold text-stone-400 uppercase tracking-widest block truncate">Orders Dispatched</span>
                <span className="font-mono text-2xl font-black text-stone-900 dark:text-white block truncate">
                  {demoActive ? demoStats.ordersToday : orders.length}
                </span>
                <span className="text-[9px] font-mono text-emerald-500 block font-semibold truncate">+12.2% drone log</span>
              </div>
              <div className="p-3 rounded-xl bg-purple-600 text-white shadow-md shrink-0 flex items-center justify-center">
                <ShoppingBag size={18} />
              </div>
            </div>

            {/* Metric 3: Active web visitors */}
            <div className="p-5 rounded-2xl border border-stone-200/60 dark:border-stone-850 bg-stone-50/50 dark:bg-neutral-900/10 flex items-center justify-between gap-4 overflow-hidden min-w-0">
              <div className="space-y-1 min-w-0 flex-1">
                <span className="text-[10px] font-mono font-bold text-stone-400 uppercase tracking-widest block truncate">Active Web Nodes</span>
                <span className="font-mono text-2xl font-black text-stone-900 dark:text-white block truncate">
                  {demoActive ? demoStats.visitors : '142'}
                </span>
                <span className="text-[9px] font-mono text-emerald-500 block font-semibold animate-pulse truncate">● Synchronized live</span>
              </div>
              <div className="p-3 rounded-xl bg-sky-600 text-white shadow-md shrink-0 flex items-center justify-center">
                <Users size={18} />
              </div>
            </div>

            {/* Metric 4: CRM support tickets */}
            <div className="p-5 rounded-2xl border border-stone-200/60 dark:border-stone-850 bg-stone-50/50 dark:bg-neutral-900/10 flex items-center justify-between gap-4 overflow-hidden min-w-0">
              <div className="space-y-1 min-w-0 flex-1">
                <span className="text-[10px] font-mono font-bold text-stone-400 uppercase tracking-widest block truncate">CRM Pending Tickets</span>
                <span className="font-mono text-2xl font-black text-stone-900 dark:text-white block truncate">
                  {totalPendingTickets}
                </span>
                <span className="text-[9px] font-mono text-amber-500 block font-semibold truncate">Requires calibration response</span>
              </div>
              <div className="p-3 rounded-xl bg-amber-600 text-white shadow-md shrink-0 flex items-center justify-center">
                <Ticket size={18} />
              </div>
            </div>

          </div>

          {/* Sales chart trends */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            
            <div className="lg:col-span-2 p-6 rounded-3xl border border-stone-200/60 dark:border-stone-850 bg-white/70 dark:bg-stone-950/40 backdrop-blur-md space-y-4">
              <h3 className="font-display font-semibold text-sm text-stone-800 dark:text-white flex items-center gap-2">
                <Activity size={14} className="text-orange-500 animate-pulse" />
                24-Hour Administrative Sales & Node Traffic
              </h3>
              <p className="text-[11px] text-stone-400 font-light">
                Real-time transactional curves showing combined totals across digital storefront instances.
              </p>

              <div className="h-64 w-full pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={HOURLY_SALES_DATA}>
                    <defs>
                      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ea580c" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#ea580c" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="hour" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                    <Tooltip contentStyle={{ background: '#1c1917', border: '1px solid #2e2a24', borderRadius: '12px', fontSize: '11px', color: '#fff' }} />
                    <Area type="monotone" dataKey="sales" stroke="#ea580c" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* DEMO ENGINE CONSOLE PANEL */}
            <div className="p-6 rounded-3xl border border-orange-500/20 bg-orange-500/5 text-left flex flex-col justify-between">
              <div className="space-y-4">
                <span className="px-2 py-0.5 rounded bg-orange-500/10 text-orange-600 dark:text-orange-400 font-mono text-[9px] font-bold uppercase tracking-wider flex items-center gap-1 w-fit">
                  <Cpu size={10} className="animate-spin-slow" />
                  Demo Presentation Engine
                </span>
                <h3 className="font-display font-bold text-lg text-stone-900 dark:text-white tracking-tight">Presentation Controls</h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-normal font-light">
                  Toggle Demo Mode to activate synthetic background transactions (orders, review submissions, support tickets, stock alerts) cycling every 7 seconds.
                </p>

                {/* TOGGLE */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800">
                  <span className="text-xs font-mono font-bold text-stone-700 dark:text-stone-300">Live Simulation Status:</span>
                  <button
                    onClick={() => { play('click'); setDemoActive(!demoActive); }}
                    className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-all ${
                      demoActive 
                        ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-500/15' 
                        : 'bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-white text-white'
                    }`}
                  >
                    {demoActive ? <Square size={12} fill="currentColor" /> : <Play size={12} fill="currentColor" />}
                    {demoActive ? 'Active' : 'Initiate'}
                  </button>
                </div>

                {/* FORCED TRIGGERS */}
                <div className="space-y-2 pt-2 text-xs">
                  <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest block font-bold">Manual Trigger Overrides</span>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={triggerManualSale}
                      className="p-2 border border-stone-200 dark:border-stone-850 hover:border-orange-500 rounded-lg text-[10px] font-semibold hover:text-orange-500 transition-colors bg-white dark:bg-stone-900 cursor-pointer"
                    >
                      Force Sale
                    </button>
                    <button
                      onClick={triggerManualLowStock}
                      className="p-2 border border-stone-200 dark:border-stone-850 hover:border-orange-500 rounded-lg text-[10px] font-semibold hover:text-orange-500 transition-colors bg-white dark:bg-stone-900 cursor-pointer"
                    >
                      Low Stock
                    </button>
                    <button
                      onClick={triggerManualSupportTkt}
                      className="p-2 border border-stone-200 dark:border-stone-850 hover:border-orange-500 rounded-lg text-[10px] font-semibold hover:text-orange-500 transition-colors bg-white dark:bg-stone-900 cursor-pointer"
                    >
                      Tkt Alarm
                    </button>
                  </div>
                </div>
              </div>
              <span className="text-[9px] font-mono text-stone-400 block pt-4">© Sunset Executive Sandbox Framework.</span>
            </div>

          </div>

          {/* Live Visitor Monitor & Warehouse Cleanroom Heatmap */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Live Visitor Nodes Map */}
            <GlassCard className="p-6 border-stone-200/50 dark:border-stone-800 space-y-4 text-left">
              <div className="flex justify-between items-center pb-2 border-b border-stone-150 dark:border-stone-850">
                <h3 className="font-display font-bold text-xs text-stone-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  Live Visitor Map & Active Session Nodes
                </h3>
                <span className="text-[9px] font-mono text-stone-400">4 ACTIVE INBOUND CLIENT TRACES</span>
              </div>
              <p className="text-[10px] text-stone-400 font-light">Showing geographic and network mapping of current enterprise sessions exploring the catalog.</p>
              
              <div className="space-y-3 pt-2">
                {[
                  { location: 'Hyderabad, India (cleanroom HQ)', ip: '103.45.201.99', device: 'Sunset Quantum Fold Pro', status: 'Reviewing Escrow Checkout' },
                  { location: 'Tokyo, Japan (District 4)', ip: '192.168.4.15', device: 'Sunset Pro-Buds 3D', status: 'Calibrating Sound Signature' },
                  { location: 'San Francisco, USA', ip: '64.233.160.10', device: 'AeroGlass HUD Display', status: 'Exploring Carbon Case Catalog' },
                  { location: 'Munich, Germany', ip: '82.165.30.22', device: 'Sunset Quantum Fold Pro', status: 'Idle in Sandbox Memory' }
                ].map((node, i) => (
                  <div key={i} className="p-2.5 rounded-xl border border-stone-150 dark:border-stone-900/60 bg-white/40 dark:bg-stone-950/20 flex justify-between items-center text-xs leading-normal">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                        <span className="font-bold text-stone-800 dark:text-stone-200">{node.location}</span>
                      </div>
                      <p className="text-[9px] text-stone-400 font-mono">Session Host: {node.ip} • device: {node.device}</p>
                    </div>
                    <span className="text-[9px] font-mono font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded uppercase">
                      {node.status}
                    </span>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Warehouse Inventory Heatmap */}
            <GlassCard className="p-6 border-stone-200/50 dark:border-stone-800 space-y-4 text-left">
              <div className="flex justify-between items-center pb-2 border-b border-stone-150 dark:border-stone-850">
                <h3 className="font-display font-bold text-xs text-stone-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Layers size={14} className="text-orange-500 animate-bounce" />
                  Warehouse Cleanroom Stock density Matrix
                </h3>
                <span className="text-[9px] font-mono text-stone-400">THERMALLY ISOLATED STORAGE</span>
              </div>
              <p className="text-[10px] text-stone-400 font-light">Real-time capacity load, molecular purity coefficient, and thermal status across micro-chambers.</p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                {[
                  { row: 'Row Alpha (Dual-Hinges)', load: '88%', status: 'Optimal', color: 'bg-emerald-500', purity: '99.9997%' },
                  { row: 'Row Beta (Silicon Cores)', load: '42%', status: 'Optimal', color: 'bg-emerald-500', purity: '99.9999%' },
                  { row: 'Row Gamma (Quantum Lenses)', load: '91%', status: 'Cryogenic Alarm', color: 'bg-amber-500', purity: '99.9984%' },
                  { row: 'Row Delta (Graphene Frames)', load: '63%', status: 'Optimal', color: 'bg-emerald-500', purity: '99.9992%' }
                ].map((chamber, i) => (
                  <div key={i} className="p-3 border border-stone-200 dark:border-stone-850 bg-stone-50/50 dark:bg-neutral-900/10 rounded-xl space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-[10px] text-stone-800 dark:text-stone-200">{chamber.row}</span>
                      <span className={`h-2 w-2 rounded-full ${chamber.color}`} />
                    </div>
                    
                    {/* Visual Progress Bar */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[9px] font-mono text-stone-400">
                        <span>Capacity load</span>
                        <span className="font-bold text-stone-700 dark:text-stone-200">{chamber.load}</span>
                      </div>
                      <div className="h-1 bg-stone-200 dark:bg-stone-800 rounded-full overflow-hidden">
                        <div className="h-full bg-orange-500 rounded-full" style={{ width: chamber.load }} />
                      </div>
                    </div>

                    <div className="flex justify-between text-[8px] font-mono text-stone-400 pt-1 border-t border-stone-150 dark:border-stone-850/40">
                      <span>Purity: {chamber.purity}</span>
                      <span className="font-bold uppercase text-[7px] bg-stone-200/50 dark:bg-stone-800 px-1 rounded">{chamber.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Telemetry logger */}
          <section className="space-y-4">
            <h3 className="font-display font-bold text-sm text-stone-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Activity size={14} className="text-orange-500" />
              Active Telemetry Logging Buffer
            </h3>
            
            <div className="rounded-3xl border border-stone-200/60 dark:border-stone-800 bg-stone-950 p-5 font-mono text-[11px] text-stone-300 space-y-2 max-h-64 overflow-y-auto custom-scrollbar shadow-inner text-left">
              {systemLogs.length === 0 ? (
                <div className="text-stone-500 italic">No telemetry logs queued inside active memory. Initiate demo mode above...</div>
              ) : (
                systemLogs.map(log => (
                  <div key={log.id} className="flex gap-4 items-start border-b border-white/5 pb-1.5 last:border-none">
                    <span className="text-[9px] text-stone-500 shrink-0">[{log.timestamp}]</span>
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase shrink-0 ${
                      log.level === 'success' ? 'bg-emerald-500/10 text-emerald-400' :
                      log.level === 'warn' ? 'bg-amber-500/10 text-amber-400' :
                      log.level === 'error' ? 'bg-rose-500/10 text-rose-400' : 'bg-stone-500/10 text-stone-300'
                    }`}>
                      {log.module.toUpperCase()}
                    </span>
                    <span className="leading-relaxed truncate max-w-full">{log.message}</span>
                  </div>
                ))
              )}
            </div>
          </section>
        </>
      )}

      {/* ========================================== */}
      {/* SUB-TAB 2: AI INTELLIGENCE SUITE           */}
      {/* ========================================== */}
      {subTab === 'ai' && (
        <div className="space-y-8 animate-fade-in">
          {/* Executive Summary & Dynamic Pricing */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GlassCard className="p-6 border-stone-200/50 dark:border-stone-800 space-y-4 md:col-span-2">
              <div className="flex items-center gap-2 text-orange-600">
                <Sparkles size={18} className="animate-pulse" />
                <h4 className="font-display font-bold text-sm uppercase tracking-wider">AI Executive Decision Summary</h4>
              </div>
              <p className="text-xs text-stone-650 dark:text-stone-300 leading-relaxed font-light">
                Our active neural models estimate a **+22.4% demand delta** for Graphene folding displays in Q3. Recommendation: Increase central manufacturing capacity of "Sunset Quantum Fold Pro" by **12.5%** to protect against stockout bottlenecks. Current marketing conversion efficiency remains highly optimal at 4.2%.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-stone-150 dark:border-stone-850">
                <div className="space-y-1 text-left">
                  <span className="text-[9px] font-mono text-stone-400 uppercase tracking-wider block">AI Revenue Forecast</span>
                  <strong className="text-xl font-mono text-stone-900 dark:text-white block">$64,500 <span className="text-emerald-500 text-xs font-bold font-sans">▲</span></strong>
                </div>
                <div className="space-y-1 text-left">
                  <span className="text-[9px] font-mono text-stone-400 uppercase tracking-wider block">AI Dynamic Pricing Recs</span>
                  <strong className="text-xs font-mono text-stone-700 dark:text-emerald-400 block font-black">Increase audio accessories by 4.5%</strong>
                </div>
              </div>
            </GlassCard>

            {/* Campaign recommendations */}
            <GlassCard className="p-6 border-stone-200/50 dark:border-stone-800 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-1 text-orange-500">
                  <Target size={14} />
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider">AI Campaign Suggestion</span>
                </div>
                <h4 className="font-display font-bold text-xs text-stone-850 dark:text-white">"Acoustic Synergy VIP"</h4>
                <p className="text-[10px] text-stone-400 font-light leading-relaxed">
                  Target segment: Customers with Fold Pro purchases but no Pro-Buds 3D registry. Email campaign with customized 10% coupon codes to unlock +40% retention!
                </p>
              </div>

              <button
                onClick={() => {
                  play('achievement');
                  addNotification('AI Marketing Executed', 'Synced target CRM segments with campaign template.', 'success');
                  triggerCelebration('campaign_success', 'AI Campaign Scheduled!', 'Target group segments successfully mapped.');
                }}
                className="w-full py-2 bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950 font-bold rounded-xl text-[10px] uppercase cursor-pointer transition-colors"
              >
                Execute Target Sync
              </button>
            </GlassCard>
          </div>

          {/* AI Generator Tools & Forecasting charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            
            {/* Spec / Copy draft tool */}
            <GlassCard className="p-6 border-stone-200/50 dark:border-stone-800 space-y-4 text-left">
              <div className="flex items-center gap-2">
                <Cpu size={16} className="text-orange-500" />
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-stone-800 dark:text-white">AI Specifications & Copy Generator</h4>
              </div>
              <p className="text-[10px] text-stone-400 font-light">Draft premium hardware descriptions and physical specifications instantly.</p>

              <div className="space-y-3 pt-2">
                <div>
                  <span className="text-[9px] font-mono text-stone-400 block mb-1">Target Product Name</span>
                  <input
                    value={prodNameInput}
                    onChange={(e) => setProdNameInput(e.target.value)}
                    className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-850 dark:text-stone-200 w-full"
                  />
                </div>

                <button
                  disabled={isGenerating}
                  onClick={runAiDescriptionGenerator}
                  className="w-full py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl text-[10px] uppercase cursor-pointer"
                >
                  {isGenerating ? 'Drafting Neural Matrix Specs...' : 'Generate Copy Specifications'}
                </button>

                {generatedDesc && (
                  <div className="space-y-3 pt-2 border-t border-stone-150 dark:border-stone-850 text-left">
                    <div className="p-3 bg-stone-50 dark:bg-stone-900 rounded-xl text-[10px] italic leading-relaxed text-stone-700 dark:text-stone-300">
                      {generatedDesc}
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                      {generatedSpecs && Object.entries(generatedSpecs).map(([k, v]) => (
                        <div key={k} className="p-2 border border-stone-150 dark:border-stone-850 rounded bg-white dark:bg-neutral-900/60">
                          <span className="text-[8px] text-stone-400 block uppercase">{k}</span>
                          <span className="font-bold text-stone-700 dark:text-stone-200">{v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </GlassCard>

            {/* AI Demand Prediction Chart */}
            <GlassCard className="p-6 border-stone-200/50 dark:border-stone-800 space-y-4">
              <div className="flex items-center gap-2">
                <TrendingUp size={16} className="text-orange-500" />
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-stone-800 dark:text-white">AI Weekly Demand & Forecast Index</h4>
              </div>
              <p className="text-[10px] text-stone-400 font-light">Predicting customer acquisition rates and fulfillment cycles over the next 30 days.</p>

              <div className="h-56 w-full pt-4 font-mono text-xs">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={DEMAND_FORECAST_DATA}>
                    <XAxis dataKey="name" fontSize={9} stroke="#888" tickLine={false} axisLine={false} />
                    <YAxis fontSize={9} stroke="#888" tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ background: '#1c1917', fontSize: '10px', color: '#fff', borderRadius: '8px' }} />
                    <Bar dataKey="actual" fill="#3b82f6" name="Actual Orders" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="predicted" fill="#ea580c" name="AI Predicted Demand" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </div>

          {/* CRM Risk Score & Fraud alerts */}
          <div className="space-y-4 text-left">
            <h3 className="font-display font-bold text-xs text-stone-850 dark:text-white uppercase tracking-wider">AI Customer Segmentation, Fraud & Churn Risk Ledger</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { name: 'Sanskriti Wadher', tag: 'VIP CLIENT', risk: '2%', fraud: 'NEGLECTABLE', spend: '$4,120' },
                { name: 'Marcus Vance', tag: 'LOYAL CORE', risk: '14%', fraud: 'NEGLECTABLE', spend: '$1,899' },
                { name: 'David Lightman', tag: 'NEW CLIENT', risk: '45%', fraud: 'LOW RISK', spend: '$1,390' }
              ].map((client, i) => (
                <GlassCard key={i} className="p-4 border-stone-150 dark:border-stone-850 space-y-3">
                  <div className="flex justify-between items-center">
                    <h5 className="font-bold text-xs text-stone-850 dark:text-white">{client.name}</h5>
                    <span className="px-1.5 py-0.5 bg-orange-500/10 text-orange-600 dark:text-orange-400 font-mono text-[8px] font-bold rounded uppercase">{client.tag}</span>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-stone-100 dark:border-stone-900 text-left font-mono text-[9px]">
                    <div>
                      <span className="text-stone-400 block">Churn Risk</span>
                      <strong className="text-stone-800 dark:text-stone-200 font-bold">{client.risk}</strong>
                    </div>
                    <div>
                      <span className="text-stone-400 block">Fraud Risk</span>
                      <strong className="text-emerald-500 font-bold">{client.fraud}</strong>
                    </div>
                    <div>
                      <span className="text-stone-400 block">Life Valuation</span>
                      <strong className="text-stone-800 dark:text-stone-200 font-bold">{client.spend}</strong>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Ask AI Analyst Interactive Console */}
          <GlassCard className="p-6 border-stone-200/50 dark:border-stone-800 space-y-4 text-left">
            <div className="flex justify-between items-center pb-2 border-b border-stone-150 dark:border-stone-850">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-orange-500 animate-spin-slow" />
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-stone-800 dark:text-white">Ask AI Analyst & Executive Oracle</h4>
              </div>
              <span className="text-[9px] font-mono text-stone-400 bg-stone-100 dark:bg-stone-900 px-2 py-0.5 rounded font-bold">MODEL: DEEPMIND ANTIGRAVITY OMNI-1</span>
            </div>
            <p className="text-[10px] text-stone-400 font-light">
              Submit complex financial queries, inventory risk audits, or demographic targeting strategies to our trained sandbox engine.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={aiQuery}
                  onChange={(e) => setAiQuery(e.target.value)}
                  placeholder="Ask a strategic corporate question..."
                  className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-2.5 rounded-xl text-xs text-stone-800 dark:text-stone-200 flex-1 font-mono"
                />
                <button
                  disabled={isAnalysing}
                  onClick={() => {
                    play('click');
                    setIsAnalysing(true);
                    setAiReport(null);
                    setTimeout(() => {
                      setIsAnalysing(false);
                      play('achievement');
                      const q = aiQuery.toLowerCase();
                      if (q.includes('bottleneck') || q.includes('supply') || q.includes('substrate')) {
                        setAiReport(`### 📦 SUPPLY CHAIN ANALYSIS REPORT\n\n- **Identified Bottleneck**: High-purity graphene folding display substrates manufactured in our Munich cleanroom face a **14-day logistics lag** due to airspace restriction logs.\n- **Risk Coefficient**: **HIGH (72%)** of a stockout event if customer demand accelerates beyond 15% per cycle.\n- **Remediation Action Plan**: Immediately authorize dynamic buffer procurement of **200 substrate cores** to cover the upcoming August/September delivery pipeline.\n- **Capital Allocation**: Approximated at **$28,000** drawn from active executive escrow reserves.`);
                      } else if (q.includes('sms') || q.includes('email') || q.includes('roi') || q.includes('channel')) {
                        setAiReport(`### 📊 MARKETING CHANNEL PERFORMANCE MATRIX\n\n- **Email Channel**: Yields **4.2% conversion efficiency** with an average customer checkout of **$1,250**. Operational cost is negligible ($0.01 per dispatch block).\n- **SMS Channel**: Yields **1.8% conversion efficiency** with an average checkout of **$199**. Dispatch cost is higher ($0.05 per message block).\n- **AI Suggestion**: Email remains **3.5x more cost-efficient**. Reallocate **15% of SMS budget** to customized VIP Email loops targeted at Graphene-cased phone clients.`);
                      } else {
                        setAiReport(`### 💡 EXECUTIVE RECOMMENDATION DISPATCH\n\n- **Strategic Insight**: Analyzing the current active catalog and checkout logs for "${aiQuery}". Our predictive neural network suggests creating an automated **product bundle**.\n- **Actionable Bundle**: Pair high-volume audio items with premium folding displays at a dynamic **12% checkout discount**.\n- **Revenue Impact**: Projected to lift total average basket values by **18.4%** while clearing 25% of audio components surplus stock within 10 business cycles.`);
                      }
                      addNotification('AI Strategy Drafted', 'Computed high-fidelity corporate feedback report.', 'success');
                    }, 1200);
                  }}
                  className="px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl text-[10px] uppercase cursor-pointer whitespace-nowrap min-w-32"
                >
                  {isAnalysing ? 'Consulting Core...' : 'Consult AI Core'}
                </button>
              </div>

              {aiReport && (
                <div className="p-4 bg-stone-50/50 dark:bg-stone-900/60 rounded-2xl border border-stone-200/50 dark:border-stone-800 text-xs font-mono text-stone-700 dark:text-stone-300 leading-relaxed text-left animate-fade-in space-y-2">
                  <div className="flex items-center gap-1.5 text-[9px] font-mono font-bold text-orange-500 uppercase tracking-widest mb-1 pb-1 border-b border-stone-200/60 dark:border-stone-850">
                    <Check size={10} />
                    Oracle Strategy computed successfully
                  </div>
                  <div className="whitespace-pre-line text-[11px] leading-normal">{aiReport}</div>
                </div>
              )}
            </div>
          </GlassCard>
        </div>
      )}

      {/* ========================================== */}
      {/* SUB-TAB 3: FINANCE & GST                   */}
      {/* ========================================== */}
      {subTab === 'finance' && (
        <div className="space-y-8 animate-fade-in">
          {/* Tax / Expense Summaries */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Tax / GST panel */}
            <GlassCard className="p-5 border-stone-200 dark:border-stone-850 flex flex-col justify-between">
              <div className="space-y-2 text-left">
                <span className="text-[10px] font-mono font-bold text-orange-500 uppercase tracking-widest block">GST Tax Ledger</span>
                <h4 className="font-display font-bold text-sm text-stone-850 dark:text-white">Automated Tax Accruals</h4>
                <p className="text-[10px] text-stone-450 dark:text-stone-400 leading-normal font-light">
                  Combined CGST (9%) and SGST (9%) calculated catalog-wide. Fully compliant with enterprise billing structures.
                </p>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-stone-100 dark:border-stone-900 font-mono text-xs">
                <div className="flex justify-between">
                  <span>Gross Valuation:</span>
                  <span className="font-bold text-stone-800 dark:text-white">$48,920</span>
                </div>
                <div className="flex justify-between">
                  <span>IGST / CGST Accrued:</span>
                  <span className="text-orange-500 font-bold">$4,402.80</span>
                </div>
                <div className="flex justify-between">
                  <span>SGST Accrued:</span>
                  <span className="text-orange-500 font-bold">$4,402.80</span>
                </div>
              </div>
            </GlassCard>

            {/* Refund Processor */}
            <GlassCard className="p-5 border-stone-200 dark:border-stone-850 flex flex-col justify-between text-left">
              <div className="space-y-2">
                <span className="text-[10px] font-mono font-bold text-orange-500 uppercase tracking-widest block">Refund & Credit Management</span>
                <h4 className="font-display font-bold text-sm text-stone-850 dark:text-white">Issue Fast Refund</h4>
                <p className="text-[10px] text-stone-400 font-light leading-relaxed">
                  Enter an order identifier to dispatch instant credit reversing transactions. Funds credit customer within 15 minutes.
                </p>
              </div>

              <form onSubmit={handleIssueRefundSubmit} className="space-y-3 text-xs pt-3">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    placeholder="Order ID e.g., ord-man-23"
                    value={refundOrderId}
                    onChange={(e) => setRefundOrderId(e.target.value)}
                    className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-2 rounded-xl text-xs text-stone-800 dark:text-stone-200"
                    required
                  />
                  <input
                    type="number"
                    value={refundAmount}
                    onChange={(e) => setRefundAmount(Number(e.target.value))}
                    className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-2 rounded-xl text-xs text-stone-800 dark:text-stone-200"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl text-[10px] uppercase cursor-pointer"
                >
                  Confirm Reversing Transaction
                </button>
              </form>
            </GlassCard>

            {/* Corporate Expenses */}
            <GlassCard className="p-5 border-stone-200 dark:border-stone-850 flex flex-col justify-between">
              <div className="space-y-2 text-left">
                <span className="text-[10px] font-mono font-bold text-orange-500 uppercase tracking-widest block">Executive Expenditures</span>
                <h4 className="font-display font-bold text-sm text-stone-850 dark:text-white">Expense Tracker</h4>
                <p className="text-[10px] text-stone-400 font-light leading-relaxed">
                  Real-time business outlays computed. Protects operational margin targets.
                </p>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-stone-100 dark:border-stone-900 text-[10px] font-mono">
                <div className="flex justify-between">
                  <span>Logistics Drone Maintenance:</span>
                  <strong className="text-stone-850 dark:text-stone-200 font-bold">$1,450</strong>
                </div>
                <div className="flex justify-between">
                  <span>Cleanroom Recalibrations:</span>
                  <strong className="text-stone-850 dark:text-stone-200 font-bold">$3,200</strong>
                </div>
                <div className="flex justify-between">
                  <span>Workspace HUD Servers:</span>
                  <strong className="text-stone-850 dark:text-stone-200 font-bold">$780</strong>
                </div>
              </div>
            </GlassCard>

          </div>

          {/* Invoices List / PDF viewer mock */}
          <div className="space-y-4 text-left">
            <h3 className="font-display font-bold text-xs text-stone-850 dark:text-white uppercase tracking-wider">Corporate Sales Invoices & Settlement Receipts</h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Invoices grid list */}
              <div className="lg:col-span-2 space-y-3">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    onClick={() => { play('click'); setSelectedInvoiceId(ord.id); }}
                    className={`p-3.5 rounded-2xl border text-left flex items-center justify-between cursor-pointer transition-all ${
                      selectedInvoiceId === ord.id 
                        ? 'border-orange-500 bg-orange-500/5' 
                        : 'border-stone-200 dark:border-stone-850 hover:bg-stone-50 dark:hover:bg-stone-900/40 bg-white dark:bg-stone-950/20'
                    }`}
                  >
                    <div>
                      <span className="font-mono text-[9px] text-stone-400">Invoice: INV-{ord.id.substring(4)}</span>
                      <h4 className="font-bold text-xs text-stone-850 dark:text-white pt-0.5">{ord.customerName}</h4>
                      <span className="text-[8px] font-mono text-stone-400 block">dispatched: {ord.date}</span>
                    </div>

                    <div className="text-right">
                      <span className="font-mono text-xs font-bold text-stone-800 dark:text-white block">${ord.total}</span>
                      <span className="text-[8px] font-mono text-emerald-500 block uppercase">PAID SECURE</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected invoice PDF display */}
              <div>
                {selectedInvoiceId ? (
                  <GlassCard className="p-5 border-stone-200 dark:border-stone-850 space-y-4 font-mono text-[10px] text-left">
                    <div className="flex justify-between items-center pb-2 border-b border-stone-150 dark:border-stone-850">
                      <div>
                        <strong className="text-xs font-bold block text-orange-500 font-sans">SUNSET ERP SYSTEM</strong>
                        <span className="text-[8px] text-stone-400 block font-light">Invoice Calibration Document</span>
                      </div>
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => { play('click'); window.print(); }}
                          className="p-1.5 border border-stone-200 dark:border-stone-800 rounded hover:text-orange-500 cursor-pointer flex items-center gap-1 text-[9px] uppercase font-bold font-sans"
                          title="Print Tax Bill Invoice"
                        >
                          <Receipt size={11} />
                          Print Bill
                        </button>
                        <button
                          onClick={() => { play('success'); addNotification('Invoice Export', `Invoice exported successfully.`, 'success'); }}
                          className="p-1.5 border border-stone-200 dark:border-stone-800 rounded hover:text-orange-500 cursor-pointer"
                          title="Download Invoice Ledger PDF"
                        >
                          <Download size={12} />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-1 text-stone-750 dark:text-stone-300">
                      <div>Invoice Reference: <strong>INV-{selectedInvoiceId.substring(4)}</strong></div>
                      <div>Date Calendar: {orders.find(o => o.id === selectedInvoiceId)?.date}</div>
                      <div>Client Entity: {orders.find(o => o.id === selectedInvoiceId)?.customerName}</div>
                      <div>Shipping Node: {orders.find(o => o.id === selectedInvoiceId)?.shippingAddress}</div>
                    </div>

                    <div className="border-y border-stone-150 dark:border-stone-850 py-2.5 space-y-1 text-stone-750 dark:text-stone-300">
                      <div className="flex justify-between font-bold text-stone-850 dark:text-white">
                        <span>Calibration Item</span>
                        <span>Amt</span>
                      </div>
                      {orders.find(o => o.id === selectedInvoiceId)?.items.map((it, idx) => (
                        <div key={idx} className="flex justify-between text-[9px] text-stone-400">
                          <span>{it.name} x{it.quantity}</span>
                          <span>${it.price * it.quantity}</span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-1 pt-1.5">
                      <div className="flex justify-between">
                        <span>Accrued CGST (9%):</span>
                        <span>${Math.round((orders.find(o => o.id === selectedInvoiceId)?.total || 0) * 0.09)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Accrued SGST (9%):</span>
                        <span>${Math.round((orders.find(o => o.id === selectedInvoiceId)?.total || 0) * 0.09)}</span>
                      </div>
                      <div className="flex justify-between text-xs font-bold text-stone-850 dark:text-white pt-1">
                        <span>Total Settlement:</span>
                        <span className="text-orange-500">${orders.find(o => o.id === selectedInvoiceId)?.total}</span>
                      </div>
                    </div>
                  </GlassCard>
                ) : (
                  <div className="h-48 border border-stone-150 dark:border-stone-850 rounded-2xl flex items-center justify-center text-stone-400 text-xs font-light">
                    Select a transaction to inspect invoice receipts.
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* Corporate Human Resources & Active Employee Payroll Ledger */}
          <div className="space-y-4 text-left">
            <h3 className="font-display font-bold text-xs text-stone-850 dark:text-white uppercase tracking-wider">Corporate Human Resources & Active Employee Payroll</h3>
            <GlassCard className="p-6 border-stone-150 dark:border-stone-850/60 overflow-x-auto">
              <table className="w-full text-left font-mono text-xs border-collapse">
                <thead>
                  <tr className="border-b border-stone-200 dark:border-stone-800 text-stone-400 text-[10px] uppercase tracking-wider">
                    <th className="pb-3 font-semibold">Employee ID</th>
                    <th className="pb-3 font-semibold">Entity Name</th>
                    <th className="pb-3 font-semibold">Department & Role</th>
                    <th className="pb-3 font-semibold text-right">Annual Salary</th>
                    <th className="pb-3 font-semibold text-center">Perf Index</th>
                    <th className="pb-3 font-semibold text-right">Settlement</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-150 dark:divide-stone-900/60">
                  {[
                    { id: 'EMP-001', name: 'Sanskriti Wadher', role: 'CEO & Managing Director', salary: 350000, perf: '9.9/10', dept: 'Executive Administration' },
                    { id: 'EMP-002', name: 'Rajesh Sharma', role: 'Lead Audio Hardware Architect', salary: 180000, perf: '9.7/10', dept: 'Cleanroom Production' },
                    { id: 'EMP-003', name: 'Priya Patel', role: 'Drone Fleet Logistics Commander', salary: 165000, perf: '9.5/10', dept: 'Autonomous Fulfillment' },
                    { id: 'EMP-004', name: 'Sandra Geller', role: 'Senior Customer Success Architect', salary: 110000, perf: '9.2/10', dept: 'CRM Relations' }
                  ].map((emp) => (
                    <tr key={emp.id} className="hover:bg-stone-50/50 dark:hover:bg-stone-900/20 transition-colors">
                      <td className="py-3.5 font-bold text-orange-500">{emp.id}</td>
                      <td className="py-3.5 font-bold text-stone-800 dark:text-stone-100">{emp.name}</td>
                      <td className="py-3.5 text-stone-500">
                        <span className="block">{emp.role}</span>
                        <span className="text-[9px] text-stone-400 uppercase font-light">{emp.dept}</span>
                      </td>
                      <td className="py-3.5 text-right font-bold text-stone-800 dark:text-stone-200">${emp.salary.toLocaleString()}</td>
                      <td className="py-3.5 text-center text-emerald-500 font-bold">{emp.perf}</td>
                      <td className="py-3.5 text-right">
                        <button
                          onClick={() => {
                            play('click');
                            setSelectedEmployeePaystub({
                              ...emp,
                              payPeriod: 'July 2026',
                              basic: Math.round(emp.salary / 12),
                              allowance: emp.id === 'EMP-002' ? 1500 : 800, // cleanroom allowance
                              bonus: Math.round((emp.salary / 12) * 0.15), // perf bonus
                              provTax: Math.round((emp.salary / 12) * 0.04), // professional tax
                              epf: Math.round((emp.salary / 12) * 0.12), // provident fund
                            });
                          }}
                          className="px-2.5 py-1.5 bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-white text-white font-bold text-[9px] uppercase rounded-lg cursor-pointer transition-all"
                        >
                          Payroll paystub
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </GlassCard>
          </div>

          {/* Interactive Paystub Overlay / Slip display (modal-like overlay on state) */}
          {selectedEmployeePaystub && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md animate-fade-in">
              <GlassCard id="print-tax-invoice-sheet" className="w-full max-w-lg p-8 border-stone-200 dark:border-stone-800 space-y-6 text-left relative bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100">
                
                {/* Close Button */}
                <button
                  onClick={() => { play('click'); setSelectedEmployeePaystub(null); }}
                  className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-700 dark:hover:text-white rounded-full border border-stone-200 dark:border-stone-800 cursor-pointer print:hidden"
                >
                  ✕
                </button>

                <div className="text-center space-y-1.5 border-b border-stone-150 dark:border-stone-800 pb-4">
                  <span className="font-mono text-[9px] font-bold text-orange-500 tracking-widest uppercase block">Corporate Salary Disbursement</span>
                  <h3 className="font-display font-bold text-xl tracking-tight text-stone-900 dark:text-white">Sunset ERP Payroll Statement</h3>
                  <p className="text-[10px] text-stone-400 font-mono">Statement Ref: MST-PAYSLIP-{selectedEmployeePaystub.id}-{Math.floor(Math.random() * 90000) + 10000}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs font-mono border-b border-stone-100 dark:border-stone-900 pb-4">
                  <div className="space-y-1">
                    <span className="text-[9px] text-stone-400 uppercase block">Employee Information</span>
                    <div className="font-bold text-stone-850 dark:text-white">{selectedEmployeePaystub.name}</div>
                    <div className="text-stone-500">{selectedEmployeePaystub.role}</div>
                    <div className="text-[10px] text-stone-400">{selectedEmployeePaystub.dept}</div>
                  </div>
                  <div className="space-y-1 text-right">
                    <span className="text-[9px] text-stone-400 uppercase block">Disbursement Schedule</span>
                    <div>Pay Period: <strong>{selectedEmployeePaystub.payPeriod}</strong></div>
                    <div>Account Node: <span className="font-mono text-[9px] text-stone-400">HASH-{selectedEmployeePaystub.id}-ERP</span></div>
                    <div>Status: <span className="text-emerald-500 font-bold uppercase text-[9px] bg-emerald-500/10 px-1.5 py-0.5 rounded">Settled / Direct</span></div>
                  </div>
                </div>

                {/* Earnings & Deductions Tables */}
                <div className="grid grid-cols-2 gap-6 text-xs font-mono">
                  <div className="space-y-3">
                    <h5 className="font-bold text-[10px] text-stone-400 uppercase tracking-wider pb-1 border-b border-stone-150 dark:border-stone-800">Earnings</h5>
                    <div className="space-y-1 text-stone-650 dark:text-stone-300">
                      <div className="flex justify-between">
                        <span>Basic Salary:</span>
                        <span className="font-bold">${selectedEmployeePaystub.basic.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Cleanroom Allowance:</span>
                        <span className="font-bold">${selectedEmployeePaystub.allowance}</span>
                      </div>
                      <div className="flex justify-between text-emerald-500">
                        <span>Perf Bonus (15%):</span>
                        <span className="font-bold">+${selectedEmployeePaystub.bonus.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h5 className="font-bold text-[10px] text-stone-400 uppercase tracking-wider pb-1 border-b border-stone-150 dark:border-stone-800">Deductions</h5>
                    <div className="space-y-1 text-stone-650 dark:text-stone-300">
                      <div className="flex justify-between text-rose-500">
                        <span>Professional Tax:</span>
                        <span className="font-bold">-${selectedEmployeePaystub.provTax}</span>
                      </div>
                      <div className="flex justify-between text-rose-500">
                        <span>Provident Fund (EPF):</span>
                        <span className="font-bold">-${selectedEmployeePaystub.epf}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>TDS Deductions:</span>
                        <span>$0</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Net Payout Summary */}
                <div className="bg-stone-50 dark:bg-stone-900/60 p-4 rounded-2xl border border-stone-150 dark:border-stone-850 flex justify-between items-center font-mono">
                  <div>
                    <span className="text-[10px] font-bold text-stone-400 uppercase block">NET MONTHLY SETTLEMENT DISBURSED</span>
                    <span className="text-[9px] text-stone-400 font-light italic">After professional tax and EPF contributions</span>
                  </div>
                  <strong className="text-xl font-mono text-orange-500">
                    ${(selectedEmployeePaystub.basic + selectedEmployeePaystub.allowance + selectedEmployeePaystub.bonus - selectedEmployeePaystub.provTax - selectedEmployeePaystub.epf).toLocaleString()}
                  </strong>
                </div>

                <div className="flex gap-3 print:hidden">
                  <button
                    onClick={() => { play('click'); window.print(); }}
                    className="flex-1 py-3 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider cursor-pointer text-center"
                  >
                    Print Salary Slip
                  </button>
                  <button
                    onClick={() => { play('click'); setSelectedEmployeePaystub(null); }}
                    className="py-3 px-6 border border-stone-200 dark:border-stone-800 rounded-xl text-stone-500 hover:text-stone-800 dark:hover:text-white hover:bg-stone-50 dark:hover:bg-stone-900 text-xs font-bold uppercase cursor-pointer"
                  >
                    Close
                  </button>
                </div>

              </GlassCard>
            </div>
          )}
        </div>
      )}

      {/* ========================================== */}
      {/* SUB-TAB 4: MARKETING SUITE                 */}
      {/* ========================================== */}
      {subTab === 'marketing' && (
        <div className="space-y-8 animate-fade-in">
          {/* Active campaign builder & Coupons creator */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            
            {/* Campaign Builder Form */}
            <GlassCard className="p-6 border-stone-200 dark:border-stone-800 space-y-4 text-left">
              <div className="flex items-center gap-2">
                <Megaphone size={16} className="text-orange-500 animate-pulse" />
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-stone-850 dark:text-white">Corporate Campaign Dispatcher</h4>
              </div>
              <p className="text-[10px] text-stone-400 font-light">Design active push notifications, email campaigns, SMS blasts, or seasonal announcements.</p>

              <form onSubmit={handleLaunchCampaignSubmit} className="space-y-4 text-xs pt-2">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-[9px] font-mono text-stone-400 block mb-1">Campaign Title</span>
                    <input
                      value={campName}
                      onChange={(e) => setCampName(e.target.value)}
                      className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-850 dark:text-stone-200 w-full"
                      required
                    />
                  </div>

                  <div>
                    <span className="text-[9px] font-mono text-stone-400 block mb-1">Target Channel</span>
                    <select
                      value={campChannel}
                      onChange={(e) => setCampChannel(e.target.value as any)}
                      className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-850 dark:text-stone-200 w-full"
                    >
                      <option value="Email">Email Circular Newsletter</option>
                      <option value="SMS">High-speed Mobile SMS</option>
                      <option value="Push">Holographic HUD Push Notification</option>
                    </select>
                  </div>
                </div>

                <div>
                  <span className="text-[9px] font-mono text-stone-400 block mb-1">Allocated Campaign Budget (USD)</span>
                  <input
                    type="number"
                    value={campBudget}
                    onChange={(e) => setCampBudget(Number(e.target.value))}
                    className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-850 dark:text-stone-200 w-full"
                  />
                </div>

                <div>
                  <span className="text-[9px] font-mono text-stone-400 block mb-1">Circular Content Packet</span>
                  <textarea
                    rows={3}
                    value={campBody}
                    onChange={(e) => setCampBody(e.target.value)}
                    className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-850 dark:text-stone-200 w-full resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-linear-to-r from-orange-600 to-hotpink text-white font-bold rounded-xl text-[10px] uppercase tracking-wider cursor-pointer"
                >
                  Dispatch Campaign Telemetry
                </button>
              </form>
            </GlassCard>

            {/* Banner & Coupon configuration */}
            <div className="space-y-6">
              
              {/* Promo Banner Manager */}
              <GlassCard className="p-6 border-stone-200 dark:border-stone-850 space-y-4 text-left">
                <h4 className="font-display font-bold text-xs uppercase tracking-wider">Active Storefront Banner Config</h4>
                <p className="text-[10px] text-stone-400 font-light">Directly update the banner displays on the store customer side instantly.</p>

                <div className="space-y-3 pt-2 text-xs">
                  <div>
                    <span className="text-[9px] font-mono text-stone-400 block mb-1">Banner Large Title</span>
                    <input
                      value={promoBanner.title}
                      onChange={(e) => setPromoBanner({ ...promoBanner, title: e.target.value })}
                      className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-850 dark:text-stone-200 w-full"
                    />
                  </div>

                  <div>
                    <span className="text-[9px] font-mono text-stone-400 block mb-1">Banner Subtitle / CTA text</span>
                    <input
                      value={promoBanner.subtitle}
                      onChange={(e) => setPromoBanner({ ...promoBanner, subtitle: e.target.value })}
                      className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-850 dark:text-stone-200 w-full"
                    />
                  </div>

                  <div className="p-3 bg-linear-to-r from-orange-600 to-hotpink rounded-xl text-white font-display font-bold text-xs text-center shadow">
                    Banner Preview: {promoBanner.title}
                  </div>
                </div>
              </GlassCard>

              {/* Coupon creation card */}
              <GlassCard className="p-6 border-stone-200 dark:border-stone-850 space-y-4 text-left">
                <h4 className="font-display font-bold text-xs uppercase tracking-wider">Coupon Code Generator</h4>
                <p className="text-[10px] text-stone-400 font-light">Generate discount coupon codes matching active pricing campaigns.</p>

                <div className="space-y-3 pt-2 text-xs">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-[9px] font-mono text-stone-400 block mb-1">Coupon code</span>
                      <input
                        value={couponCodeInput}
                        onChange={(e) => setCouponCodeInput(e.target.value.toUpperCase())}
                        className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-2 rounded-xl text-xs text-stone-850 dark:text-stone-200 w-full"
                      />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono text-stone-400 block mb-1">Value (percent)</span>
                      <input
                        type="number"
                        value={couponVal}
                        onChange={(e) => setCouponVal(Number(e.target.value))}
                        className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-2 rounded-xl text-xs text-stone-850 dark:text-stone-200 w-full"
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      if (!couponCodeInput) return;
                      addCoupon({
                        code: couponCodeInput,
                        discountType: 'percent',
                        discountValue: couponVal,
                        minPurchase: 100,
                        isActive: true,
                        expiresAt: '2026-12-31'
                      });
                      play('success');
                      addNotification('Coupon Created', `Discount code ${couponCodeInput} added to memory registry.`, 'success');
                      triggerCelebration('coupon_applied', 'New coupon code registered!', `Discount code ${couponCodeInput} is now live!`);
                      setCouponCodeInput('');
                    }}
                    className="w-full py-2 bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950 font-bold rounded-xl text-[10px] uppercase cursor-pointer"
                  >
                    Generate Discount coupon
                  </button>
                </div>
              </GlassCard>

            </div>

          </div>

          {/* List of active campaigns */}
          <div className="space-y-4 text-left">
            <h3 className="font-display font-bold text-xs text-stone-850 dark:text-white uppercase tracking-wider">Active Marketing Coupons Register</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {coupons.map((c, i) => (
                <GlassCard key={i} className="p-3 border-stone-150 dark:border-stone-850 flex items-center justify-between font-mono text-xs">
                  <div>
                    <strong className="text-stone-800 dark:text-white block font-black text-sm">{c.code}</strong>
                    <span className="text-[9px] text-stone-400 block">Value: {c.discountValue}% off</span>
                  </div>
                  <span className="text-[8px] bg-emerald-500/10 text-emerald-500 font-bold font-mono px-1.5 py-0.5 rounded uppercase">LIVE</span>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Campaign ROI & Budget Analytics Chart */}
          <div className="space-y-4 text-left">
            <h3 className="font-display font-bold text-xs text-stone-850 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <TrendingUp size={14} className="text-orange-500" />
              Campaign Performance ROI & Budget Allocations
            </h3>
            <GlassCard className="p-6 border-stone-200/50 dark:border-stone-800 space-y-4">
              <p className="text-[10px] text-stone-400 font-light">Comparing budget expenditure lines versus generated conversion revenue across dispatched digital channels.</p>
              
              <div className="h-64 w-full pt-4 font-mono text-[9px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={[
                    { name: 'Launch Warmup', budget: 1500, roi: 3800 },
                    { name: 'Audio Blitz', budget: 3500, roi: 8900 },
                    { name: 'VIP Email Circular', budget: 800, roi: 12400 },
                    { name: 'Holo Push Beta', budget: 5000, roi: 14500 },
                    { name: 'Quantum Fold Launch', budget: 12000, roi: 28900 },
                    { name: 'Current Active ERP', budget: campBudget || 5000, roi: (campBudget || 5000) * 3.4 }
                  ]}>
                    <defs>
                      <linearGradient id="colorBudget" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.15}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorRoi" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.15}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" stroke="#888" fontSize={9} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888" fontSize={9} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                    <Tooltip contentStyle={{ background: '#1c1917', fontSize: '10px', color: '#fff', borderRadius: '8px' }} />
                    <Area type="monotone" dataKey="budget" stroke="#ef4444" strokeWidth={1.5} name="Budget Spent ($)" fillOpacity={1} fill="url(#colorBudget)" />
                    <Area type="monotone" dataKey="roi" stroke="#10b981" strokeWidth={2} name="Revenue Generated ($)" fillOpacity={1} fill="url(#colorRoi)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-3 border-t border-stone-150 dark:border-stone-850 text-xs font-mono">
                <div>
                  <span className="text-[8px] text-stone-400 block uppercase">Total Dispatched Budget</span>
                  <strong className="text-stone-850 dark:text-stone-200">${(22800 + (campBudget || 0)).toLocaleString()}</strong>
                </div>
                <div>
                  <span className="text-[8px] text-stone-400 block uppercase">Total Conversion Revenue</span>
                  <strong className="text-emerald-500">${(68500 + (campBudget || 0) * 3.4).toLocaleString()}</strong>
                </div>
                <div>
                  <span className="text-[8px] text-stone-400 block uppercase">Average Campaign ROI Lift</span>
                  <strong className="text-orange-500">+340% absolute conversion</strong>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      )}

    </div>
  );
}
