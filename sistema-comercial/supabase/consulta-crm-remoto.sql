SELECT
    table_name,
    column_name,
    data_type
FROM information_schema.columns
WHERE table_schema = 'public'
  AND (
      table_name = 'crm_atividades'
      OR column_name IN (
          'demanda_estimada_kw',
          'potencia_sugerida_kwp',
          'temperatura_lead',
          'proximo_contato_em',
          'observacoes_comerciais',
          'origem'
      )
  )
ORDER BY table_name, ordinal_position;
