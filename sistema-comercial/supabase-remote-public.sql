


SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;


CREATE SCHEMA IF NOT EXISTS "public";


ALTER SCHEMA "public" OWNER TO "pg_database_owner";


COMMENT ON SCHEMA "public" IS 'standard public schema';



CREATE OR REPLACE FUNCTION "public"."can_user_create_proposta"("target_user_id" "uuid") RETURNS boolean
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
declare
    is_pro boolean;
    proposta_count int;
begin
    -- 1. Verifica se o usuário tem uma assinatura ativa
    select exists (
        select 1 from public.subscriptions 
        where user_id = target_user_id and status = 'active'
    ) into is_pro;

    -- 2. Se for PRO, acesso liberado (true)
    if is_pro then
        return true;
    end if;

    -- 3. Se não for PRO, conta quantas propostas ele fez no mês atual
    select count(*)
    from public.propostas
    where user_id = target_user_id
    and created_at >= date_trunc('month', now())
    into proposta_count;

    -- 4. Retorna true se ele tiver feito menos de 20 propostas
    return proposta_count < 20;
end;
$$;


ALTER FUNCTION "public"."can_user_create_proposta"("target_user_id" "uuid") OWNER TO "postgres";


CREATE OR REPLACE FUNCTION "public"."delete_unverified_users"() RETURNS "void"
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
BEGIN
  DELETE FROM auth.users
  WHERE email_confirmed_at IS NULL
    AND created_at < now() - interval '1 day';
END;
$$;


ALTER FUNCTION "public"."delete_unverified_users"() OWNER TO "postgres";


CREATE OR REPLACE FUNCTION "public"."handle_new_user"() RETURNS "trigger"
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (
    new.id, 
    new.raw_user_meta_data->>'full_name', 
    new.raw_user_meta_data->>'avatar_url'
  );
  RETURN new;
END;
$$;


ALTER FUNCTION "public"."handle_new_user"() OWNER TO "postgres";


CREATE OR REPLACE FUNCTION "public"."rls_auto_enable"() RETURNS "event_trigger"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO 'pg_catalog'
    AS $$
DECLARE
  cmd record;
BEGIN
  FOR cmd IN
    SELECT *
    FROM pg_event_trigger_ddl_commands()
    WHERE command_tag IN ('CREATE TABLE', 'CREATE TABLE AS', 'SELECT INTO')
      AND object_type IN ('table','partitioned table')
  LOOP
     IF cmd.schema_name IS NOT NULL AND cmd.schema_name IN ('public') AND cmd.schema_name NOT IN ('pg_catalog','information_schema') AND cmd.schema_name NOT LIKE 'pg_toast%' AND cmd.schema_name NOT LIKE 'pg_temp%' THEN
      BEGIN
        EXECUTE format('alter table if exists %s enable row level security', cmd.object_identity);
        RAISE LOG 'rls_auto_enable: enabled RLS on %', cmd.object_identity;
      EXCEPTION
        WHEN OTHERS THEN
          RAISE LOG 'rls_auto_enable: failed to enable RLS on %', cmd.object_identity;
      END;
     ELSE
        RAISE LOG 'rls_auto_enable: skip % (either system schema or not in enforced list: %.)', cmd.object_identity, cmd.schema_name;
     END IF;
  END LOOP;
END;
$$;


ALTER FUNCTION "public"."rls_auto_enable"() OWNER TO "postgres";

SET default_tablespace = '';

SET default_table_access_method = "heap";


CREATE TABLE IF NOT EXISTS "public"."arquivos_clientes" (
    "id" "uuid" DEFAULT "extensions"."uuid_generate_v4"() NOT NULL,
    "cliente_id" "uuid",
    "campo_id" "uuid",
    "caminho_storage" "text" NOT NULL,
    "nome_arquivo" "text" NOT NULL,
    "enviado_em" timestamp with time zone DEFAULT "timezone"('utc'::"text", "now"())
);


ALTER TABLE "public"."arquivos_clientes" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."clientes" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "created_at" timestamp with time zone DEFAULT "timezone"('utc'::"text", "now"()) NOT NULL,
    "user_id" "uuid" NOT NULL,
    "nome" "text" NOT NULL,
    "email" "text",
    "telefone" "text",
    "documento" "text",
    "concessionaria" "text",
    "codigo_uc" "text",
    "cidade" "text",
    "estado" "text",
    "status_id" "uuid"
);


ALTER TABLE "public"."clientes" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."config_campos_repositorio" (
    "id" "uuid" DEFAULT "extensions"."uuid_generate_v4"() NOT NULL,
    "nome" "text" NOT NULL,
    "tipo" "text" NOT NULL,
    "obrigatorio" boolean DEFAULT false,
    "ordem" integer DEFAULT 0,
    "ativo" boolean DEFAULT true
);


ALTER TABLE "public"."config_campos_repositorio" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."homologacao_documentos_config" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "created_at" timestamp with time zone DEFAULT "timezone"('utc'::"text", "now"()) NOT NULL,
    "user_id" "uuid" NOT NULL,
    "nome" "text" NOT NULL,
    "tipo" "text" DEFAULT 'pdf'::"text" NOT NULL,
    "obrigatorio" boolean DEFAULT true NOT NULL,
    "ativo" boolean DEFAULT true NOT NULL,
    CONSTRAINT "homologacao_documentos_config_tipo_check" CHECK (("tipo" = ANY (ARRAY['pdf'::"text", 'foto'::"text"])))
);


ALTER TABLE "public"."homologacao_documentos_config" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."homologacao_documentos_uploads" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "created_at" timestamp with time zone DEFAULT "timezone"('utc'::"text", "now"()) NOT NULL,
    "user_id" "uuid" NOT NULL,
    "integrador_id" "uuid" NOT NULL,
    "projeto_id" "uuid" NOT NULL,
    "documento_config_id" "uuid",
    "nome" "text" NOT NULL,
    "tipo" "text" NOT NULL,
    "storage_path" "text" NOT NULL
);


ALTER TABLE "public"."homologacao_documentos_uploads" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."homologacao_integradores" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "created_at" timestamp with time zone DEFAULT "timezone"('utc'::"text", "now"()) NOT NULL,
    "user_id" "uuid" NOT NULL,
    "nome" "text" NOT NULL,
    "contato" "text",
    "portal_token" "uuid" DEFAULT "gen_random_uuid"() NOT NULL
);


ALTER TABLE "public"."homologacao_integradores" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."homologacao_notificacoes" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "created_at" timestamp with time zone DEFAULT "timezone"('utc'::"text", "now"()) NOT NULL,
    "user_id" "uuid" NOT NULL,
    "projeto_id" "uuid",
    "tipo" "text" NOT NULL,
    "chave" "text" NOT NULL,
    "titulo" "text" NOT NULL,
    "descricao" "text",
    "lida_em" timestamp with time zone,
    CONSTRAINT "homologacao_notificacoes_tipo_check" CHECK (("tipo" = ANY (ARRAY['projeto_recebido'::"text", 'prazo_proximo'::"text"])))
);


ALTER TABLE "public"."homologacao_notificacoes" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."homologacao_projetos" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "created_at" timestamp with time zone DEFAULT "timezone"('utc'::"text", "now"()) NOT NULL,
    "updated_at" timestamp with time zone DEFAULT "timezone"('utc'::"text", "now"()) NOT NULL,
    "user_id" "uuid" NOT NULL,
    "integrador_id" "uuid" NOT NULL,
    "status_id" "uuid",
    "nome" "text" NOT NULL,
    "email" "text",
    "telefone" "text",
    "cidade" "text",
    "estado" "text",
    "cpf_cnpj" "text" DEFAULT ''::"text" NOT NULL,
    "rg" "text" DEFAULT ''::"text" NOT NULL,
    "orgao_emissor" "text" DEFAULT ''::"text" NOT NULL,
    "endereco" "text" DEFAULT ''::"text" NOT NULL,
    "bairro" "text" DEFAULT ''::"text" NOT NULL,
    "cep" "text" DEFAULT ''::"text" NOT NULL,
    "concessionaria" "text" DEFAULT ''::"text" NOT NULL,
    "cidade_concessionaria" "text" DEFAULT ''::"text" NOT NULL,
    "cnpj_concessionaria" "text" DEFAULT ''::"text" NOT NULL,
    "unidade_consumidora" "text" DEFAULT ''::"text" NOT NULL,
    "titular" "text" DEFAULT ''::"text" NOT NULL,
    "representante" "text" DEFAULT ''::"text" NOT NULL,
    "cpf_representante" "text" DEFAULT ''::"text" NOT NULL,
    "contratado_nome" "text" DEFAULT 'Asaweb Energia Solar'::"text" NOT NULL,
    "contratado_cpf" "text" DEFAULT '00.000.000/0001-00'::"text" NOT NULL,
    "contratado_rg" "text" DEFAULT ''::"text" NOT NULL,
    "contratado_orgao_emissor" "text" DEFAULT ''::"text" NOT NULL,
    "contratado_endereco" "text" DEFAULT ''::"text" NOT NULL,
    "consumo_medio_kwh" numeric DEFAULT 0 NOT NULL,
    "potencia_kwp" numeric DEFAULT 0 NOT NULL,
    "demanda_calculada_kw" numeric DEFAULT 0 NOT NULL,
    "tipo_ligacao" "text" DEFAULT 'Bifasico'::"text" NOT NULL,
    "protocolo" "text",
    "prazo" "text" DEFAULT 'Novo projeto'::"text" NOT NULL,
    "responsavel" "text" DEFAULT ''::"text" NOT NULL,
    "procuracao_gerada" boolean DEFAULT false NOT NULL,
    "equipamentos" "jsonb" DEFAULT '[]'::"jsonb" NOT NULL,
    "datasheets" "uuid"[] DEFAULT '{}'::"uuid"[] NOT NULL,
    "checklist" "jsonb" DEFAULT '[]'::"jsonb" NOT NULL,
    "campos_adicionais" "jsonb" DEFAULT '[]'::"jsonb" NOT NULL,
    "beneficiarias" "jsonb" DEFAULT '[]'::"jsonb" NOT NULL,
    "metodo_rateio" "text" DEFAULT 'porcentagem'::"text" NOT NULL,
    "prazo_em" "date",
    CONSTRAINT "homologacao_projetos_metodo_rateio_check" CHECK (("metodo_rateio" = ANY (ARRAY['prioridade'::"text", 'porcentagem'::"text"]))),
    CONSTRAINT "homologacao_projetos_tipo_ligacao_check" CHECK (("tipo_ligacao" = ANY (ARRAY['Monofasico'::"text", 'Bifasico'::"text", 'Trifasico'::"text"])))
);


ALTER TABLE "public"."homologacao_projetos" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."homologacao_status" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "created_at" timestamp with time zone DEFAULT "timezone"('utc'::"text", "now"()) NOT NULL,
    "user_id" "uuid" NOT NULL,
    "nome" "text" NOT NULL,
    "cor" "text" DEFAULT '#64748b'::"text" NOT NULL,
    "ordem" integer DEFAULT 0 NOT NULL
);


ALTER TABLE "public"."homologacao_status" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."inversores" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "modelo" character varying(255) NOT NULL,
    "fabricante" character varying(255) NOT NULL,
    "potencia_kw" numeric NOT NULL,
    "tags" "text"[],
    "datasheet_path" "text" NOT NULL,
    "criado_em" timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    "created_at" timestamp with time zone DEFAULT "timezone"('utc'::"text", "now"()) NOT NULL
);


ALTER TABLE "public"."inversores" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."kanban_status" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "created_at" timestamp with time zone DEFAULT "timezone"('utc'::"text", "now"()) NOT NULL,
    "user_id" "uuid" NOT NULL,
    "nome" "text" NOT NULL,
    "cor" "text" DEFAULT '#64748b'::"text" NOT NULL,
    "ordem" integer DEFAULT 0 NOT NULL,
    "nome_normalizado" "text" GENERATED ALWAYS AS ("lower"("btrim"("nome"))) STORED
);


ALTER TABLE "public"."kanban_status" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."prices" (
    "id" "text" NOT NULL,
    "product_id" "text",
    "active" boolean,
    "description" "text",
    "unit_amount" bigint,
    "currency" "text",
    "type" "text",
    "interval" "text",
    "interval_count" integer,
    "metadata" "jsonb",
    CONSTRAINT "prices_currency_check" CHECK (("char_length"("currency") = 3)),
    CONSTRAINT "prices_interval_check" CHECK (("interval" = ANY (ARRAY['day'::"text", 'week'::"text", 'month'::"text", 'year'::"text"]))),
    CONSTRAINT "prices_type_check" CHECK (("type" = ANY (ARRAY['one_time'::"text", 'recurring'::"text"])))
);


ALTER TABLE "public"."prices" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."products" (
    "id" "text" NOT NULL,
    "active" boolean,
    "name" "text",
    "description" "text",
    "image" "text",
    "metadata" "jsonb"
);


ALTER TABLE "public"."products" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."profiles" (
    "id" "uuid" NOT NULL,
    "full_name" "text",
    "company_name" "text",
    "phone" "text",
    "website" "text",
    "avatar_url" "text",
    "company_logo_url" "text",
    "updated_at" timestamp with time zone DEFAULT "timezone"('utc'::"text", "now"()),
    "stripe_customer_id" "text",
    "stripe_subscription_id" "text",
    "stripe_price_id" "text",
    "role" character varying(50) DEFAULT 'user'::character varying
);


ALTER TABLE "public"."profiles" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."propostas" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "created_at" timestamp with time zone DEFAULT "timezone"('utc'::"text", "now"()) NOT NULL,
    "user_id" "uuid" NOT NULL,
    "cliente_name" "text" NOT NULL,
    "valor_total" numeric NOT NULL,
    "potencia_kwp" numeric NOT NULL,
    "cliente_email" "text",
    "itens_config" "jsonb" DEFAULT '[]'::"jsonb",
    "consumo_mensal" numeric,
    "geracao_estimada" numeric,
    "payback_anos" numeric,
    "tipo_telhado" "text"
);


ALTER TABLE "public"."propostas" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."subscriptions" (
    "id" "text" NOT NULL,
    "user_id" "uuid" NOT NULL,
    "status" "text",
    "metadata" "jsonb",
    "price_id" "text",
    "quantity" integer,
    "cancel_at_period_end" boolean,
    "created" timestamp with time zone DEFAULT "timezone"('utc'::"text", "now"()) NOT NULL,
    "current_period_start" timestamp with time zone DEFAULT "timezone"('utc'::"text", "now"()) NOT NULL,
    "current_period_end" timestamp with time zone DEFAULT "timezone"('utc'::"text", "now"()) NOT NULL,
    "ended_at" timestamp with time zone DEFAULT "timezone"('utc'::"text", "now"()),
    "cancel_at" timestamp with time zone DEFAULT "timezone"('utc'::"text", "now"()),
    "canceled_at" timestamp with time zone DEFAULT "timezone"('utc'::"text", "now"()),
    "trial_start" timestamp with time zone DEFAULT "timezone"('utc'::"text", "now"()),
    "trial_end" timestamp with time zone DEFAULT "timezone"('utc'::"text", "now"()),
    CONSTRAINT "subscriptions_status_check" CHECK (("status" = ANY (ARRAY['trialing'::"text", 'active'::"text", 'canceled'::"text", 'incomplete'::"text", 'incomplete_expired'::"text", 'past_due'::"text", 'unpaid'::"text"])))
);


ALTER TABLE "public"."subscriptions" OWNER TO "postgres";


ALTER TABLE ONLY "public"."arquivos_clientes"
    ADD CONSTRAINT "arquivos_clientes_cliente_id_campo_id_key" UNIQUE ("cliente_id", "campo_id");



ALTER TABLE ONLY "public"."arquivos_clientes"
    ADD CONSTRAINT "arquivos_clientes_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."clientes"
    ADD CONSTRAINT "clientes_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."config_campos_repositorio"
    ADD CONSTRAINT "config_campos_repositorio_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."homologacao_documentos_config"
    ADD CONSTRAINT "homologacao_documentos_config_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."homologacao_documentos_uploads"
    ADD CONSTRAINT "homologacao_documentos_uploads_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."homologacao_integradores"
    ADD CONSTRAINT "homologacao_integradores_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."homologacao_notificacoes"
    ADD CONSTRAINT "homologacao_notificacoes_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."homologacao_notificacoes"
    ADD CONSTRAINT "homologacao_notificacoes_user_id_chave_key" UNIQUE ("user_id", "chave");



ALTER TABLE ONLY "public"."homologacao_projetos"
    ADD CONSTRAINT "homologacao_projetos_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."homologacao_status"
    ADD CONSTRAINT "homologacao_status_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."inversores"
    ADD CONSTRAINT "inversores_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."kanban_status"
    ADD CONSTRAINT "kanban_status_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."kanban_status"
    ADD CONSTRAINT "kanban_status_user_nome_normalizado_key" UNIQUE ("user_id", "nome_normalizado");



ALTER TABLE ONLY "public"."prices"
    ADD CONSTRAINT "prices_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."products"
    ADD CONSTRAINT "products_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."profiles"
    ADD CONSTRAINT "profiles_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."profiles"
    ADD CONSTRAINT "profiles_stripe_customer_id_key" UNIQUE ("stripe_customer_id");



ALTER TABLE ONLY "public"."profiles"
    ADD CONSTRAINT "profiles_stripe_subscription_id_key" UNIQUE ("stripe_subscription_id");



ALTER TABLE ONLY "public"."propostas"
    ADD CONSTRAINT "propostas_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."subscriptions"
    ADD CONSTRAINT "subscriptions_pkey" PRIMARY KEY ("id");



CREATE INDEX "idx_homologacao_documentos_config_user_ativo" ON "public"."homologacao_documentos_config" USING "btree" ("user_id", "ativo");



CREATE INDEX "idx_homologacao_documentos_config_user_id" ON "public"."homologacao_documentos_config" USING "btree" ("user_id");



CREATE UNIQUE INDEX "idx_homologacao_integradores_portal_token" ON "public"."homologacao_integradores" USING "btree" ("portal_token");



CREATE INDEX "idx_homologacao_integradores_user_id" ON "public"."homologacao_integradores" USING "btree" ("user_id");



CREATE INDEX "idx_homologacao_projetos_user_integrador" ON "public"."homologacao_projetos" USING "btree" ("user_id", "integrador_id");



CREATE INDEX "idx_homologacao_status_user_id_ordem" ON "public"."homologacao_status" USING "btree" ("user_id", "ordem");



CREATE INDEX "idx_homologacao_uploads_projeto" ON "public"."homologacao_documentos_uploads" USING "btree" ("projeto_id");



CREATE INDEX "idx_homologacao_uploads_user_projeto" ON "public"."homologacao_documentos_uploads" USING "btree" ("user_id", "projeto_id");



CREATE INDEX "idx_profiles_stripe_customer_id" ON "public"."profiles" USING "btree" ("stripe_customer_id");



ALTER TABLE ONLY "public"."arquivos_clientes"
    ADD CONSTRAINT "arquivos_clientes_campo_id_fkey" FOREIGN KEY ("campo_id") REFERENCES "public"."config_campos_repositorio"("id") ON DELETE RESTRICT;



ALTER TABLE ONLY "public"."arquivos_clientes"
    ADD CONSTRAINT "arquivos_clientes_cliente_id_fkey" FOREIGN KEY ("cliente_id") REFERENCES "public"."clientes"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."clientes"
    ADD CONSTRAINT "clientes_profile_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."profiles"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."clientes"
    ADD CONSTRAINT "clientes_status_id_fkey" FOREIGN KEY ("status_id") REFERENCES "public"."kanban_status"("id") ON DELETE SET NULL;



ALTER TABLE ONLY "public"."clientes"
    ADD CONSTRAINT "clientes_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."homologacao_documentos_config"
    ADD CONSTRAINT "homologacao_documentos_config_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."homologacao_documentos_uploads"
    ADD CONSTRAINT "homologacao_documentos_uploads_documento_config_id_fkey" FOREIGN KEY ("documento_config_id") REFERENCES "public"."homologacao_documentos_config"("id") ON DELETE SET NULL;



ALTER TABLE ONLY "public"."homologacao_documentos_uploads"
    ADD CONSTRAINT "homologacao_documentos_uploads_integrador_id_fkey" FOREIGN KEY ("integrador_id") REFERENCES "public"."homologacao_integradores"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."homologacao_documentos_uploads"
    ADD CONSTRAINT "homologacao_documentos_uploads_projeto_id_fkey" FOREIGN KEY ("projeto_id") REFERENCES "public"."homologacao_projetos"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."homologacao_documentos_uploads"
    ADD CONSTRAINT "homologacao_documentos_uploads_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."homologacao_integradores"
    ADD CONSTRAINT "homologacao_integradores_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."homologacao_notificacoes"
    ADD CONSTRAINT "homologacao_notificacoes_projeto_id_fkey" FOREIGN KEY ("projeto_id") REFERENCES "public"."homologacao_projetos"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."homologacao_notificacoes"
    ADD CONSTRAINT "homologacao_notificacoes_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."homologacao_projetos"
    ADD CONSTRAINT "homologacao_projetos_integrador_id_fkey" FOREIGN KEY ("integrador_id") REFERENCES "public"."homologacao_integradores"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."homologacao_projetos"
    ADD CONSTRAINT "homologacao_projetos_status_id_fkey" FOREIGN KEY ("status_id") REFERENCES "public"."homologacao_status"("id") ON DELETE SET NULL;



ALTER TABLE ONLY "public"."homologacao_projetos"
    ADD CONSTRAINT "homologacao_projetos_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."homologacao_status"
    ADD CONSTRAINT "homologacao_status_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."kanban_status"
    ADD CONSTRAINT "kanban_status_profile_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."profiles"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."kanban_status"
    ADD CONSTRAINT "kanban_status_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."prices"
    ADD CONSTRAINT "prices_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id");



ALTER TABLE ONLY "public"."profiles"
    ADD CONSTRAINT "profiles_id_fkey" FOREIGN KEY ("id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."propostas"
    ADD CONSTRAINT "propostas_profile_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."profiles"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."propostas"
    ADD CONSTRAINT "propostas_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."subscriptions"
    ADD CONSTRAINT "subscriptions_price_id_fkey" FOREIGN KEY ("price_id") REFERENCES "public"."prices"("id");



ALTER TABLE ONLY "public"."subscriptions"
    ADD CONSTRAINT "subscriptions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id");



CREATE POLICY "Apenas admins podem inserir inversores" ON "public"."inversores" FOR INSERT TO "authenticated" WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND (("profiles"."role")::"text" = 'admin'::"text")))));



CREATE POLICY "Apenas usuarios logados podem buscar inversores" ON "public"."inversores" FOR SELECT TO "authenticated" USING (true);



CREATE POLICY "Permitir exclusao de campos" ON "public"."config_campos_repositorio" FOR DELETE TO "authenticated" USING (true);



CREATE POLICY "Permitir inserção de campos" ON "public"."config_campos_repositorio" FOR INSERT TO "authenticated" WITH CHECK (true);



CREATE POLICY "Permitir leitura de campos" ON "public"."config_campos_repositorio" FOR SELECT TO "authenticated" USING (true);



CREATE POLICY "Permitir leitura de inversores para usuários autenticados" ON "public"."inversores" FOR SELECT TO "authenticated" USING (true);



CREATE POLICY "Permitir tudo para o próprio usuário" ON "public"."profiles" USING (("auth"."uid"() = "id")) WITH CHECK (("auth"."uid"() = "id"));



CREATE POLICY "Portal publico pode acompanhar projetos do integrador" ON "public"."homologacao_projetos" FOR SELECT TO "anon" USING (true);



CREATE POLICY "Portal publico pode criar projeto para integrador valido" ON "public"."homologacao_projetos" FOR INSERT TO "anon" WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."homologacao_integradores" "i"
  WHERE (("i"."id" = "homologacao_projetos"."integrador_id") AND ("i"."user_id" = "homologacao_projetos"."user_id")))));



CREATE POLICY "Portal publico pode ler documentos ativos" ON "public"."homologacao_documentos_config" FOR SELECT TO "anon" USING (("ativo" = true));



CREATE POLICY "Portal publico pode ler integrador pelo link" ON "public"."homologacao_integradores" FOR SELECT TO "anon" USING (true);



CREATE POLICY "Portal publico pode ler status do integrador" ON "public"."homologacao_status" FOR SELECT TO "anon" USING (true);



CREATE POLICY "Portal publico pode ler uploads do proprio projeto" ON "public"."homologacao_documentos_uploads" FOR SELECT TO "anon" USING (true);



CREATE POLICY "Portal publico pode registrar uploads do projeto" ON "public"."homologacao_documentos_uploads" FOR INSERT TO "anon" WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."homologacao_projetos" "p"
  WHERE (("p"."id" = "homologacao_documentos_uploads"."projeto_id") AND ("p"."integrador_id" = "homologacao_documentos_uploads"."integrador_id") AND ("p"."user_id" = "homologacao_documentos_uploads"."user_id")))));



CREATE POLICY "Usuarios gerenciam documentos do portal" ON "public"."homologacao_documentos_config" TO "authenticated" USING (("auth"."uid"() = "user_id")) WITH CHECK (("auth"."uid"() = "user_id"));



CREATE POLICY "Usuarios gerenciam projetos de homologacao" ON "public"."homologacao_projetos" TO "authenticated" USING (("auth"."uid"() = "user_id")) WITH CHECK (("auth"."uid"() = "user_id"));



CREATE POLICY "Usuarios gerenciam seus integradores de homologacao" ON "public"."homologacao_integradores" TO "authenticated" USING (("auth"."uid"() = "user_id")) WITH CHECK (("auth"."uid"() = "user_id"));



CREATE POLICY "Usuarios gerenciam status de homologacao" ON "public"."homologacao_status" TO "authenticated" USING (("auth"."uid"() = "user_id")) WITH CHECK (("auth"."uid"() = "user_id"));



CREATE POLICY "Usuarios gerenciam uploads de homologacao" ON "public"."homologacao_documentos_uploads" TO "authenticated" USING (("auth"."uid"() = "user_id")) WITH CHECK (("auth"."uid"() = "user_id"));



CREATE POLICY "Usuarios podem gerenciar suas próprias propostas" ON "public"."propostas" USING (("auth"."uid"() = "user_id"));



CREATE POLICY "Usuários podem gerenciar seus próprios clientes" ON "public"."clientes" USING (("auth"."uid"() = "user_id"));



CREATE POLICY "Usuários podem gerenciar seus próprios status" ON "public"."kanban_status" USING (("auth"."uid"() = "user_id")) WITH CHECK (("auth"."uid"() = "user_id"));



CREATE POLICY "Usuários podem gerenciar suas notificações de homologação" ON "public"."homologacao_notificacoes" TO "authenticated" USING (("auth"."uid"() = "user_id")) WITH CHECK (("auth"."uid"() = "user_id"));



CREATE POLICY "Usuários podem inserir suas próprias propostas" ON "public"."propostas" FOR INSERT WITH CHECK (("auth"."uid"() = "user_id"));



CREATE POLICY "Usuários podem ler suas próprias assinaturas" ON "public"."subscriptions" FOR SELECT USING (("auth"."uid"() = "user_id"));



CREATE POLICY "Usuários podem ver a própria assinatura" ON "public"."subscriptions" FOR SELECT USING (("auth"."uid"() = "user_id"));



CREATE POLICY "Usuários podem ver suas próprias propostas" ON "public"."propostas" FOR SELECT USING (("auth"."uid"() = "user_id"));



ALTER TABLE "public"."arquivos_clientes" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."clientes" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."config_campos_repositorio" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."homologacao_documentos_config" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."homologacao_documentos_uploads" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."homologacao_integradores" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."homologacao_notificacoes" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."homologacao_projetos" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."homologacao_status" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."inversores" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."kanban_status" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."prices" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."products" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."profiles" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."propostas" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."subscriptions" ENABLE ROW LEVEL SECURITY;


GRANT USAGE ON SCHEMA "public" TO "postgres";
GRANT USAGE ON SCHEMA "public" TO "anon";
GRANT USAGE ON SCHEMA "public" TO "authenticated";
GRANT USAGE ON SCHEMA "public" TO "service_role";



GRANT ALL ON FUNCTION "public"."can_user_create_proposta"("target_user_id" "uuid") TO "anon";
GRANT ALL ON FUNCTION "public"."can_user_create_proposta"("target_user_id" "uuid") TO "authenticated";
GRANT ALL ON FUNCTION "public"."can_user_create_proposta"("target_user_id" "uuid") TO "service_role";



GRANT ALL ON FUNCTION "public"."delete_unverified_users"() TO "anon";
GRANT ALL ON FUNCTION "public"."delete_unverified_users"() TO "authenticated";
GRANT ALL ON FUNCTION "public"."delete_unverified_users"() TO "service_role";



GRANT ALL ON FUNCTION "public"."handle_new_user"() TO "anon";
GRANT ALL ON FUNCTION "public"."handle_new_user"() TO "authenticated";
GRANT ALL ON FUNCTION "public"."handle_new_user"() TO "service_role";



GRANT ALL ON FUNCTION "public"."rls_auto_enable"() TO "anon";
GRANT ALL ON FUNCTION "public"."rls_auto_enable"() TO "authenticated";
GRANT ALL ON FUNCTION "public"."rls_auto_enable"() TO "service_role";



GRANT ALL ON TABLE "public"."arquivos_clientes" TO "anon";
GRANT ALL ON TABLE "public"."arquivos_clientes" TO "authenticated";
GRANT ALL ON TABLE "public"."arquivos_clientes" TO "service_role";



GRANT ALL ON TABLE "public"."clientes" TO "anon";
GRANT ALL ON TABLE "public"."clientes" TO "authenticated";
GRANT ALL ON TABLE "public"."clientes" TO "service_role";



GRANT ALL ON TABLE "public"."config_campos_repositorio" TO "anon";
GRANT ALL ON TABLE "public"."config_campos_repositorio" TO "authenticated";
GRANT ALL ON TABLE "public"."config_campos_repositorio" TO "service_role";



GRANT INSERT,REFERENCES,DELETE,TRIGGER,TRUNCATE,MAINTAIN,UPDATE ON TABLE "public"."homologacao_documentos_config" TO "anon";
GRANT ALL ON TABLE "public"."homologacao_documentos_config" TO "authenticated";
GRANT ALL ON TABLE "public"."homologacao_documentos_config" TO "service_role";



GRANT SELECT,REFERENCES,DELETE,TRIGGER,TRUNCATE,MAINTAIN,UPDATE ON TABLE "public"."homologacao_documentos_uploads" TO "anon";
GRANT ALL ON TABLE "public"."homologacao_documentos_uploads" TO "authenticated";
GRANT ALL ON TABLE "public"."homologacao_documentos_uploads" TO "service_role";



GRANT ALL ON TABLE "public"."homologacao_integradores" TO "anon";
GRANT ALL ON TABLE "public"."homologacao_integradores" TO "authenticated";
GRANT ALL ON TABLE "public"."homologacao_integradores" TO "service_role";



GRANT ALL ON TABLE "public"."homologacao_notificacoes" TO "anon";
GRANT ALL ON TABLE "public"."homologacao_notificacoes" TO "authenticated";
GRANT ALL ON TABLE "public"."homologacao_notificacoes" TO "service_role";



GRANT ALL ON TABLE "public"."homologacao_projetos" TO "anon";
GRANT ALL ON TABLE "public"."homologacao_projetos" TO "authenticated";
GRANT ALL ON TABLE "public"."homologacao_projetos" TO "service_role";



GRANT ALL ON TABLE "public"."homologacao_status" TO "anon";
GRANT ALL ON TABLE "public"."homologacao_status" TO "authenticated";
GRANT ALL ON TABLE "public"."homologacao_status" TO "service_role";



GRANT ALL ON TABLE "public"."inversores" TO "anon";
GRANT ALL ON TABLE "public"."inversores" TO "authenticated";
GRANT ALL ON TABLE "public"."inversores" TO "service_role";



GRANT ALL ON TABLE "public"."kanban_status" TO "anon";
GRANT ALL ON TABLE "public"."kanban_status" TO "authenticated";
GRANT ALL ON TABLE "public"."kanban_status" TO "service_role";



GRANT ALL ON TABLE "public"."prices" TO "anon";
GRANT ALL ON TABLE "public"."prices" TO "authenticated";
GRANT ALL ON TABLE "public"."prices" TO "service_role";



GRANT ALL ON TABLE "public"."products" TO "anon";
GRANT ALL ON TABLE "public"."products" TO "authenticated";
GRANT ALL ON TABLE "public"."products" TO "service_role";



GRANT ALL ON TABLE "public"."profiles" TO "anon";
GRANT ALL ON TABLE "public"."profiles" TO "authenticated";
GRANT ALL ON TABLE "public"."profiles" TO "service_role";



GRANT ALL ON TABLE "public"."propostas" TO "anon";
GRANT ALL ON TABLE "public"."propostas" TO "authenticated";
GRANT ALL ON TABLE "public"."propostas" TO "service_role";



GRANT ALL ON TABLE "public"."subscriptions" TO "anon";
GRANT ALL ON TABLE "public"."subscriptions" TO "authenticated";
GRANT ALL ON TABLE "public"."subscriptions" TO "service_role";



ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES TO "service_role";






ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS TO "service_role";






ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES TO "service_role";







