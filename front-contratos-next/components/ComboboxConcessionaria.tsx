'use client';

import { useEffect, useState } from 'react';

interface Concessionaria {
  slug: string;
  nome: string;
  cidade_sede: string;
  cnpj: string;
}

interface Props {
  value: string;
  onChange: (slug: string, concessionaria: Concessionaria | undefined) => void;
}

export default function ComboboxConcessionaria({ value, onChange }: Props) {
  const [concessionarias, setConcessionarias] = useState<Concessionaria[]>([]);
  const [erro, setErro] = useState('');

  useEffect(() => {
    let ativo = true;
    fetch('/concessionarias.json')
      .then((response) => {
        if (!response.ok) throw new Error('Falha ao carregar concessionárias');
        return response.json() as Promise<Concessionaria[]>;
      })
      .then((dados) => { if (ativo) setConcessionarias(dados); })
      .catch(() => { if (ativo) setErro('Não foi possível carregar a lista de concessionárias.'); });
    return () => { ativo = false; };
  }, []);

  return (
    <div>
      <select
        id="concessionaria"
        name="concessionaria"
        value={value}
        onChange={(event) => {
          const slug = event.target.value;
          const selecionada = concessionarias.find((item) => item.slug === slug);
          onChange(slug, selecionada);
        }}
        required
        aria-describedby={erro ? 'concessionaria-erro' : undefined}
      >
        <option value="">Selecione a concessionária</option>
        {concessionarias.map((item) => (
          <option key={item.slug} value={item.slug}>{item.nome}</option>
        ))}
      </select>
      {erro && <p id="concessionaria-erro" role="alert">{erro}</p>}
    </div>
  );
}
