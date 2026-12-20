SELECT
    to_regclass('public.crm_atividades') AS tabela_crm_atividades,
    (
        SELECT COUNT(*)
        FROM information_schema.columns
        WHERE table_schema = 'public'
          AND table_name = 'clientes'
          AND column_name IN (
              'demanda_estimada_kw',
              'potencia_sugerida_kwp',
              'temperatura_lead',
              'proximo_contato_em',
              'observacoes_comerciais',
              'origem'
          )
    ) AS colunas_crm_em_clientes;
