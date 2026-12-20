import type { Metadata } from 'next';
import LandingFeaturePage from '@/app/components/LandingFeaturePage';

export const metadata: Metadata = {
  title: 'Funil Kanban de Vendas Solares | Asaweb',
  description: 'Visualize oportunidades em um funil Kanban e acompanhe a evolução dos clientes no processo comercial.',
};

export default function Page() {
  return <LandingFeaturePage
    number="04"
    eyebrow="Funil comercial Kanban"
    title="Enxergue suas vendas de"
    highlight="uma nova perspectiva."
    description="Visualize os clientes por etapa do processo comercial, identifique gargalos e mova oportunidades conforme a negociação avança. Um quadro visual para dar ritmo à operação."
    pain="Sem uma visão clara das etapas, fica difícil saber onde cada oportunidade está e o que precisa acontecer agora."
    benefits={['Visualize clientes distribuídos pelas etapas do funil.', 'Mova cartões entre status para refletir o avanço da negociação.', 'Organize e personalize as etapas do processo comercial.']}
    steps={[
      { title: 'Organize as etapas', description: 'Configure as colunas que representam o processo comercial da sua empresa.' },
      { title: 'Acompanhe oportunidades', description: 'Visualize os clientes em cada fase e abra suas informações.' },
      { title: 'Atualize o andamento', description: 'Mova os cartões conforme a conversa e a negociação evoluem.' },
    ]}
    closing="Tenha clareza sobre o que está em andamento e qual é o próximo movimento."
  />;
}
