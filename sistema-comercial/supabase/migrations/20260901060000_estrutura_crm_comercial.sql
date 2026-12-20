-- Campos comerciais da oportunidade.
ALTER TABLE public.clientes
  ADD COLUMN IF NOT EXISTS consumo_medio_kwh numeric,
  ADD COLUMN IF NOT EXISTS demanda_estimada_kw numeric,
  ADD COLUMN IF NOT EXISTS potencia_sugerida_kwp numeric,
  ADD COLUMN IF NOT EXISTS origem text,
  ADD COLUMN IF NOT EXISTS temperatura_lead text
    CHECK (temperatura_lead IN ('frio', 'morno', 'quente'))
    DEFAULT 'frio',
  ADD COLUMN IF NOT EXISTS proximo_contato_em date,
  ADD COLUMN IF NOT EXISTS observacoes_comerciais text;

CREATE TABLE IF NOT EXISTS public.crm_atividades (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  cliente_id uuid NOT NULL REFERENCES public.clientes(id) ON DELETE CASCADE,
  titulo text NOT NULL,
  tipo text NOT NULL CHECK (tipo IN ('ligacao', 'mensagem', 'tarefa', 'nota')) DEFAULT 'tarefa',
  concluida boolean NOT NULL DEFAULT false,
  agendada_para date,
  concluida_em timestamptz
);

CREATE INDEX IF NOT EXISTS crm_atividades_cliente_agendada_idx
  ON public.crm_atividades (cliente_id, concluida, agendada_para);

ALTER TABLE public.crm_atividades ENABLE ROW LEVEL SECURITY;

-- Remove as duas grafias para tornar a migration segura em bancos parcialmente preparados.
DROP POLICY IF EXISTS
  "Usuários podem gerenciar atividades comerciais próprias"
  ON public.crm_atividades;

DROP POLICY IF EXISTS
  "Usuarios podem gerenciar atividades comerciais proprias"
  ON public.crm_atividades;

-- O usuário só acessa atividades próprias vinculadas a clientes que também possui.
CREATE POLICY "Usuarios podem gerenciar atividades comerciais proprias"
  ON public.crm_atividades
  FOR ALL
  TO authenticated
  USING (
    auth.uid() = user_id
    AND EXISTS (
      SELECT 1
      FROM public.clientes c
      WHERE c.id = crm_atividades.cliente_id
        AND c.user_id = auth.uid()
    )
  )
  WITH CHECK (
    auth.uid() = user_id
    AND EXISTS (
      SELECT 1
      FROM public.clientes c
      WHERE c.id = crm_atividades.cliente_id
        AND c.user_id = auth.uid()
    )
  );

-- Remove os privilégios padrão amplos e concede apenas operações necessárias.
REVOKE ALL ON TABLE public.crm_atividades
  FROM PUBLIC, anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE
  ON TABLE public.crm_atividades
  TO authenticated;

NOTIFY pgrst, 'reload schema';
