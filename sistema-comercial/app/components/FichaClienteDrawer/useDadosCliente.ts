import { useState, useEffect, useTransition, useMemo } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { SupabaseClient } from '@supabase/supabase-js';
import { ClienteData, KanbanStatus, Proposta } from './types';

function removerStatusDuplicados(statuses: KanbanStatus[]) {
  const idsPorNome = new Set<string>();

  return statuses.filter(status => {
    const nomeNormalizado = status.nome.trim().toLocaleLowerCase('pt-BR');
    if (idsPorNome.has(nomeNormalizado)) return false;

    idsPorNome.add(nomeNormalizado);
    return true;
  });
}

export function useDadosCliente(clienteId: string | null, onAtualizado?: () => void, onClose?: () => void) {
  const supabase: SupabaseClient = useMemo(() => createClient(), []);
  const [isPending, startTransition] = useTransition();
  const [loading, setLoading] = useState(true);
  
  const [cliente, setCliente] = useState<ClienteData | null>(null);
  const [propostas, setPropostas] = useState<Proposta[]>([]);
  const [listaStatus, setListaStatus] = useState<KanbanStatus[]>([]);

  useEffect(() => {
    if (!clienteId) return;
    
    async function carregarFicha() {
      setLoading(true);
      try {
        const { data: statusData } = await supabase.from('kanban_status').select('*').order('ordem');
        if (statusData) setListaStatus(removerStatusDuplicados(statusData));

        const { data: clientData } = await supabase
          .from('clientes')
          .select('*, kanban_status(nome)')
          .eq('id', clienteId)
          .single();
        
        if (clientData) {
          setCliente(clientData);
          const { data: propData } = await supabase
            .from('propostas')
            .select('*')
            .eq('cliente_name', clientData.nome)
            .order('created_at', { ascending: false });
          
          if (propData) setPropostas(propData);
        }
      } catch (error) {
        console.error('Erro ao carregar ficha:', error);
      } finally {
        setLoading(false);
      }
    }

    carregarFicha();
  }, [clienteId, supabase]);

  const handleChangeCliente = (campo: keyof ClienteData, valor: string | null) => {
    if (cliente) setCliente({ ...cliente, [campo]: valor } as ClienteData);
  };

  const salvarCliente = async () => {
    if (!cliente?.nome.trim()) return;
    startTransition(async () => {
      try {
        const dadosAtualizacao = { ...cliente };
        delete (dadosAtualizacao as Partial<ClienteData>).id;
        delete (dadosAtualizacao as Partial<ClienteData>).kanban_status;
        const { error } = await supabase.from('clientes').update(dadosAtualizacao).eq('id', clienteId);
        if (error) throw error;
        if (onAtualizado) onAtualizado();
      } catch (error: unknown) {
        alert('Erro ao atualizar: ' + (error instanceof Error ? error.message : 'erro desconhecido'));
      }
    });
  };

  const excluirCliente = async () => {
    if (!confirm(`⚠️ ATENÇÃO: Deseja realmente excluir o cliente "${cliente?.nome}"?`)) return;
    startTransition(async () => {
      try {
        const { error } = await supabase.from('clientes').delete().eq('id', clienteId);
        if (error) throw error;
        alert('Cliente removido com sucesso!');
        if (onAtualizado) onAtualizado();
        if (onClose) onClose();
      } catch (error: unknown) {
        alert('Erro ao excluir: ' + (error instanceof Error ? error.message : 'erro desconhecido'));
      }
    });
  };

  return { 
    cliente, handleChangeCliente, salvarCliente, excluirCliente, 
    propostas, setPropostas, 
    listaStatus, setListaStatus, 
    loading, isPending, supabase 
  };
}
