import type { Metadata } from 'next';
import LandingFeaturePage from '@/app/components/LandingFeaturePage';

export const metadata: Metadata = {
  title: 'Propostas Comerciais em PDF | Asaweb',
  description: 'Crie propostas solares em PDF com identidade visual, indicadores de economia, ROI e payback.',
};

export default function Page() {
  return <LandingFeaturePage
    number="02"
    eyebrow="Propostas comerciais em PDF"
    title="Apresente seu projeto com"
    highlight="profissionalismo."
    description="Transforme o estudo de viabilidade em uma proposta comercial clara, visual e pronta para apresentar. Mostre ao cliente os números do projeto e fortaleça a percepção de valor da sua empresa."
    pain="Uma boa oportunidade perde força quando a proposta é confusa, genérica ou demora para ficar pronta."
    benefits={['Gere documentos PDF com a identidade visual da sua empresa.', 'Apresente estimativas de geração, economia, ROI e payback.', 'Organize os dados do projeto em um material fácil de compartilhar.']}
    steps={[
      { title: 'Selecione o projeto', description: 'Use os dados do cliente e do dimensionamento como ponto de partida.' },
      { title: 'Apresente os resultados', description: 'Destaque os indicadores financeiros e técnicos relevantes para a decisão.' },
      { title: 'Compartilhe o PDF', description: 'Tenha um documento comercial pronto para baixar e apresentar.' },
    ]}
    closing="Sua proposta precisa transmitir o valor do projeto antes mesmo da reunião."
  />;
}
