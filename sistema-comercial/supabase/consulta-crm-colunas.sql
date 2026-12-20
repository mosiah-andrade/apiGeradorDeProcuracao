SELECT
    column_name,
    data_type,
    is_nullable,
    column_default
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name = 'clientes'
  AND column_name IN (
      'consumo_medio_kwh',
      'demanda_estimada_kw',
      'potencia_sugerida_kwp',
      'origem',
      'temperatura_lead',
      'proximo_contato_em',
      'observacoes_comerciais'
  )
ORDER BY column_name;
