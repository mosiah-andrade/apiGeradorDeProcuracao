import type { Metadata } from 'next';
import LandingFeaturePage from '@/app/components/LandingFeaturePage';

export const metadata: Metadata = {
  title: 'Atividades e Follow-up Comercial | Asaweb',
  description: 'Acompanhe tarefas, retornos e atividades relacionadas aos clientes no CRM Asaweb.',
};

export default function Page() {
  return <LandingFeaturePage
    number="05"
    eyebrow="Atividades e follow-up"
    title="Transforme boas intenções em"
    highlight="próximas ações."
    description="Organize tarefas e acompanhamentos ligados aos clientes. Registre o que precisa ser feito, acompanhe atividades concluídas e mantenha cada oportunidade em movimento."
    pain="O cliente pediu um retorno, a equipe ficou de enviar uma informação e a rotina acabou deixando isso para depois."
    benefits={['Crie atividades vinculadas ao cliente correto.', 'Defina título, tipo e data de agendamento para cada ação.', 'Acompanhe o que foi concluído e mantenha o histórico comercial.']}
    steps={[
      { title: 'Registre o compromisso', description: 'Crie uma atividade relacionada à oportunidade ou ao cliente.' },
      { title: 'Defina quando agir', description: 'Agende o retorno ou a tarefa para não depender apenas da memória.' },
      { title: 'Conclua e acompanhe', description: 'Marque a atividade como concluída e mantenha o acompanhamento atualizado.' },
    ]}
    closing="Cada follow-up bem feito pode ser o passo que faltava para fechar negócio."
  />;
}
