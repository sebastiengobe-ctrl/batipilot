'use client';

import { useEffect, useState } from 'react';
import { Badge, Card, PageHeader } from '@/components/ui';

type DashboardData = {
  kpis?: { active?: number; newProjects?: number; construction?: number; feesIssued?: number; works?: number; avg?: number; over?: number };
  alerts?: Array<{ label?: string; level?: string }>;
  commercial?: { all?: number; won?: number; pending?: number; lost?: number; conversion?: number };
  finance?: { contractual?: number; feesIssued?: number; paid?: number; remaining?: number };
  site?: { observations?: number; observationsLate?: number; reserves?: number; reservesLate?: number; receptions?: number };
};

export default function DashboardV10() {
  const [data,setData]=useState<DashboardData|null>(null);
  const [error,setError]=useState('');
  useEffect(()=>{
    const year=new Date().getFullYear();
    fetch(`/api/dashboard-annual?year=${year}`,{cache:'no-store'})
      .then(async r=>{const body=await r.json();if(!r.ok) throw new Error(body?.error??'Erreur dashboard');return body;})
      .then(setData).catch(e=>setError(e instanceof Error?e.message:'Erreur dashboard'));
  },[]);
  if(error) return <><PageHeader title="Accueil" description="Tour de contrôle BatiPilot V10.1"/><Card><p>{error}</p></Card></>;
  if(!data) return <Card><p>Chargement du dashboard...</p></Card>;
  const k=data.kpis??{}; const c=data.commercial??{}; const f=data.finance??{}; const s=data.site??{}; const alerts=Array.isArray(data.alerts)?data.alerts:[];
  const money=(v?:number)=>Number(v??0).toLocaleString('fr-FR',{maximumFractionDigits:0})+' €';
  return <>
    <PageHeader title="Accueil" description="Votre tour de contrôle BatiPilot V10.1" actions={<Badge tone="success">Connecté aux données</Badge>}/>
    <div className="bp-kpi-grid">
      <Card className="bp-kpi"><small>Chantiers actifs</small><strong>{k.active??0}</strong><span>Portefeuille actuel</span></Card>
      <Card className="bp-kpi"><small>Nouveaux dossiers</small><strong>{k.newProjects??0}</strong><span>Cette année</span></Card>
      <Card className="bp-kpi"><small>Honoraires facturés</small><strong>{money(k.feesIssued)}</strong><span>Facturation MOE</span></Card>
      <Card className="bp-kpi"><small>Charge équipe</small><strong>{k.avg??0} %</strong><span>{k.over??0} surcharge(s)</span></Card>
    </div>
    <div className="bp-dashboard-grid">
      <Card><h2>Activité commerciale</h2><p><b>{c.all??0}</b> prospects · <b>{c.won??0}</b> gagnés · <b>{c.conversion??0}%</b> conversion</p></Card>
      <Card><h2>Finance</h2><p>Contractuel : <b>{money(f.contractual)}</b></p><p>Facturé : <b>{money(f.feesIssued)}</b> · Encaissé : <b>{money(f.paid)}</b></p><p>Reste : <b>{money(f.remaining)}</b></p></Card>
      <Card><h2>Suivi chantier</h2><p>{s.observations??0} observation(s), dont {s.observationsLate??0} échue(s)</p><p>{s.reserves??0} réserve(s), {s.receptions??0} réception(s)</p></Card>
      <Card><h2>À traiter</h2>{alerts.length?alerts.slice(0,6).map((a,i)=><p key={i}><Badge tone={a.level==='red'?'danger':a.level==='orange'?'warning':'info'}>{a.label??'Alerte'}</Badge></p>):<p>Aucune alerte prioritaire.</p>}</Card>
    </div>
  </>;
}