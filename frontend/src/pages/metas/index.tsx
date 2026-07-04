import React, { useMemo, useState } from "react"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"
import { differenceInCalendarMonths, addMonths, format, parseISO } from "date-fns"
import { ptBR } from "date-fns/locale"
import { Plus, Pencil, Trash2, Target, TrendingUp, AlertTriangle } from "lucide-react"

import PageHeader from "@components/page-header"
import Button from "@components/button"
import Modal from "@components/modal"
import ConfirmDialog from "@components/confirm-dialog"
import EmptyState from "@components/empty"
import ProgressRing from "@components/progress-ring"
import ColorPicker from "@components/color-picker"
import { Field, Input } from "@components/form"

import { useApi } from "@hooks/useApi"
import { useLocalStorage } from "@hooks/useLocalStorage"
import { dashboardService } from "@services/dashboard"
import { Dashboard, Meta } from "@utils/types"
import { formatCurrency, formatPercent } from "@utils/format"
import { today } from "@utils/date"

import { Grid, GoalCard, FormGrid, Row, ModalActions } from "./styles"

type MetaForm = Omit<Meta, "id">

const Metas: React.FC = () => {
  const [metas, setMetas] = useLocalStorage<Meta[]>("fintrack:metas", [])

  // Ritmo de sobra: media de (receitas - despesas) dos ultimos 6 meses (calculado no back).
  const { data: dashboard } = useApi<Dashboard>(() => dashboardService.obter())
  const sobraMensal = useMemo(() => {
    const serie = dashboard?.evolucaoMensal ?? []
    if (!serie.length) return 0
    const soma = serie.reduce((acc, m) => acc + (m.receitas - m.despesas), 0)
    return soma / serie.length
  }, [dashboard])

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Meta | null>(null)
  const [toDelete, setToDelete] = useState<Meta | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<MetaForm>()

  const cor = watch("cor") || "#6366F1"

  const openCreate = () => {
    setEditing(null)
    reset({
      nome: "",
      valorAlvo: 5000,
      valorAtual: 0,
      dataAlvo: format(addMonths(new Date(), 12), "yyyy-MM-dd"),
      cor: "#6366F1",
    })
    setModalOpen(true)
  }

  const openEdit = (meta: Meta) => {
    setEditing(meta)
    reset({ ...meta })
    setModalOpen(true)
  }

  const onSubmit = (form: MetaForm) => {
    const payload: MetaForm = {
      ...form,
      valorAlvo: Number(form.valorAlvo),
      valorAtual: Number(form.valorAtual),
    }
    if (editing) {
      setMetas((prev) => prev.map((m) => (m.id === editing.id ? { ...editing, ...payload } : m)))
      toast.success("Meta atualizada!")
    } else {
      setMetas((prev) => [...prev, { ...payload, id: crypto.randomUUID() }])
      toast.success("Meta criada!")
    }
    setModalOpen(false)
  }

  const confirmDelete = () => {
    if (!toDelete) return
    setMetas((prev) => prev.filter((m) => m.id !== toDelete.id))
    toast.success("Meta removida!")
    setToDelete(null)
  }

  /** Calcula progresso, quanto guardar por mes e projecao pelo ritmo atual. */
  const calcular = (meta: Meta) => {
    const restante = Math.max(0, meta.valorAlvo - meta.valorAtual)
    const progresso = meta.valorAlvo > 0 ? (meta.valorAtual / meta.valorAlvo) * 100 : 0
    const mesesRestantes = Math.max(1, differenceInCalendarMonths(parseISO(meta.dataAlvo), new Date()))
    const guardarPorMes = restante / mesesRestantes

    let projecao: string
    if (restante === 0) {
      projecao = "Meta atingida! 🎉"
    } else if (sobraMensal <= 0) {
      projecao = "Seu ritmo atual de sobra e negativo — reveja os gastos."
    } else {
      const mesesNoRitmo = Math.ceil(restante / sobraMensal)
      const dataProjetada = addMonths(new Date(), mesesNoRitmo)
      projecao = `No ritmo atual (${formatCurrency(sobraMensal)}/mes de sobra), voce atinge em ${format(dataProjetada, "MMM/yyyy", { locale: ptBR })}.`
    }

    return { restante, progresso, mesesRestantes, guardarPorMes, projecao }
  }

  return (
    <>
      <PageHeader
        title="Metas de Economia"
        subtitle="Defina objetivos e acompanhe a projecao pelo seu ritmo de sobra"
        action={
          <Button icon={<Plus size={18} />} onClick={openCreate}>
            Nova meta
          </Button>
        }
      />

      {metas.length === 0 ? (
        <EmptyState
          title="Nenhuma meta ainda"
          description='Crie uma meta como "Viagem — R$ 5.000 ate dezembro" e veja quanto guardar por mes.'
          icon={<Target size={30} />}
          action={<Button icon={<Plus size={18} />} onClick={openCreate}>Nova meta</Button>}
        />
      ) : (
        <Grid>
          {metas.map((meta, i) => {
            const c = calcular(meta)
            return (
              <GoalCard
                key={meta.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
              >
                <div className="head">
                  <strong>{meta.nome}</strong>
                  <div className="actions">
                    <button onClick={() => openEdit(meta)} aria-label="Editar">
                      <Pencil size={15} />
                    </button>
                    <button onClick={() => setToDelete(meta)} aria-label="Excluir">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <ProgressRing value={c.progresso} color={meta.cor} size={140} stroke={12}>
                  <span className="ring-value">{formatPercent(c.progresso)}</span>
                  <span className="ring-label">concluido</span>
                </ProgressRing>

                <div className="amounts">
                  {formatCurrency(meta.valorAtual)} de {formatCurrency(meta.valorAlvo)}
                </div>

                <div className="projection">
                  <div>
                    <TrendingUp size={13} style={{ verticalAlign: "-2px" }} /> Guardar{" "}
                    <b>{formatCurrency(c.guardarPorMes)}</b>/mes por {c.mesesRestantes} mes(es).
                  </div>
                  <div style={{ marginTop: 6 }}>
                    {sobraMensal <= 0 && c.restante > 0 && (
                      <AlertTriangle size={13} color="#F59E0B" style={{ verticalAlign: "-2px", marginRight: 4 }} />
                    )}
                    {c.projecao}
                  </div>
                </div>
              </GoalCard>
            )
          })}
        </Grid>
      )}

      <Modal
        open={modalOpen}
        title={editing ? "Editar meta" : "Nova meta"}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <FormGrid>
            <Field label="Nome da meta" error={errors.nome?.message}>
              <Input placeholder="Ex.: Viagem para o Chile" {...register("nome", { required: "Informe o nome" })} />
            </Field>
            <Row>
              <Field label="Valor alvo (R$)" error={errors.valorAlvo?.message}>
                <Input type="number" step="0.01" {...register("valorAlvo", { required: "Obrigatorio" })} />
              </Field>
              <Field label="Ja guardado (R$)" error={errors.valorAtual?.message}>
                <Input type="number" step="0.01" {...register("valorAtual", { required: "Obrigatorio" })} />
              </Field>
            </Row>
            <Field label="Data alvo" error={errors.dataAlvo?.message}>
              <Input type="date" {...register("dataAlvo", { required: "Informe a data" })} />
            </Field>
            <Field label="Cor">
              <input type="hidden" {...register("cor")} />
              <ColorPicker value={cor} onChange={(x) => setValue("cor", x)} />
            </Field>
            <ModalActions>
              <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit">{editing ? "Salvar" : "Criar"}</Button>
            </ModalActions>
          </FormGrid>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!toDelete}
        message={`Deseja excluir a meta "${toDelete?.nome}"?`}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </>
  )
}

export default Metas
