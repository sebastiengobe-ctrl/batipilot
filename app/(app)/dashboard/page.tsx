import { Badge, Card, PageHeader } from '@/components/ui';

const kpis = [
  { label: 'Chantiers actifs', value: '—', detail: 'Portefeuille en cours' },
  { label: 'Actions du jour', value: '—', detail: 'À traiter aujourd’hui' },
  { label: 'En attente', value: '—', detail: 'Clients et entreprises' },
  { label: 'Alertes', value: '—', detail: 'Retards et risques' },
];

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Bonjour" description="Votre tour de contrôle BatiPilot V10.1" actions={<Badge tone="info">Lot 1</Badge>} />
      <div className="bp-kpi-grid">
        {kpis.map((kpi) => (
          <Card className="bp-kpi" key={kpi.label}>
            <span>{kpi.label}</span>
            <strong>{kpi.value}</strong>
            <small>{kpi.detail}</small>
          </Card>
        ))}
      </div>
    </>
  );
}
