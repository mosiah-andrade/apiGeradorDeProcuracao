import type { Metadata } from 'next';
import LandingFeaturePage from '@/app/components/LandingFeaturePage';

export const metadata: Metadata = {
  title: 'Dimensionamento Solar Inteligente | Asaweb',
  description: 'Organize o dimensionamento fotovoltaico com dados de irradiação, consumo e estimativa de potência em um só fluxo.',
};

export default function Page() {
  return <LandingFeaturePage
    number="01"
    eyebrow="Dimensionamento fotovoltaico"
    title="Dimensione projetos solares com"
    highlight="mais confiança."
    description="Transforme os dados de consumo e localização do cliente em um estudo técnico-comercial mais organizado. Consulte informações de irradiação e avance do primeiro levantamento até a proposta."
    pain="Cada orçamento começa do zero, entre planilhas, consultas e cálculos espalhados."
    benefits={['Considere a localização e as Horas de Sol Pico (HSP) no estudo.', 'Relacione consumo médio e potência sugerida do sistema.', 'Tenha informações técnicas organizadas para embasar a conversa comercial.']}
    steps={[
      { title: 'Informe o cenário', description: 'Reúna os dados de consumo e localização do cliente para iniciar a análise.' },
      { title: 'Avalie o sistema', description: 'Use as informações de irradiação e consumo para orientar o dimensionamento.' },
      { title: 'Avance para a proposta', description: 'Leve os dados do estudo para a etapa comercial com mais contexto.' },
    ]}
    closing="Faça do estudo técnico o começo de uma venda mais consultiva."
  />;
}
