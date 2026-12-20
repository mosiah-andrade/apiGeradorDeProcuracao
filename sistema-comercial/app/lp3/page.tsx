import type { Metadata } from 'next';
import LandingFeaturePage from '@/app/components/LandingFeaturePage';

export const metadata: Metadata = {
  title: 'CRM para Integradores Solares | Asaweb',
  description: 'Organize clientes, dados comerciais, origem dos leads e próximos contatos em um CRM para energia solar.',
};

export default function Page() {
  return <LandingFeaturePage
    number="03"
    eyebrow="CRM e gestão de clientes"
    title="Conheça melhor cada cliente e"
    highlight="não perca oportunidades."
    description="Centralize os dados da carteira comercial, registre informações importantes e mantenha o histórico do relacionamento em um só lugar. Menos informação dispersa, mais contexto para sua equipe."
    pain="Contatos espalhados e informações esquecidas dificultam o acompanhamento e esfriam oportunidades."
    benefits={['Mantenha dados e informações comerciais dos clientes organizados.', 'Registre origem, temperatura do lead e observações comerciais.', 'Visualize o próximo contato e mantenha a rotina de relacionamento ativa.']}
    steps={[
      { title: 'Cadastre o contato', description: 'Reúna dados essenciais para identificar e conhecer cada oportunidade.' },
      { title: 'Enriqueça o cadastro', description: 'Registre origem, perfil, observações e temperatura do lead.' },
      { title: 'Planeje o próximo passo', description: 'Consulte o próximo contato e mantenha o relacionamento em andamento.' },
    ]}
    closing="Relacionamentos bem acompanhados começam com informações organizadas."
  />;
}
