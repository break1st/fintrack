import React, { useState } from "react"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"
import { Plus, Pencil, Trash2, Wallet } from "lucide-react"

import PageHeader from "@components/page-header"
import Button from "@components/button"
import Modal from "@components/modal"
import ConfirmDialog from "@components/confirm-dialog"
import EmptyState from "@components/empty"
import Skeleton from "@components/skeleton"
import ColorPicker from "@components/color-picker"
import { Field, Input, Select } from "@components/form"

import { useApi } from "@hooks/useApi"
import { contasService } from "@services/contas"
import { getErrorMessage } from "@lib/api"
import { Conta, ContaInput, TipoConta } from "@utils/types"
import { TIPO_CONTA_LABEL } from "@utils/constants"
import { formatCurrency } from "@utils/format"

import {
  Grid,
  AccountCard,
  CardTop,
  AccountIcon,
  CardActions,
  Balance,
  FormGrid,
  ModalActions,
} from "./styles"

const CORES_DEFAULT = "#338BF2"

const Contas: React.FC = () => {
  const { data, loading, error, refetch } = useApi<Conta[]>(() => contasService.listar())
  const contas = data ?? []

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Conta | null>(null)
  const [toDelete, setToDelete] = useState<Conta | null>(null)
  const [deleting, setDeleting] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContaInput>()

  const cor = watch("cor") || CORES_DEFAULT

  const openCreate = () => {
    setEditing(null)
    reset({ nome: "", tipo: "CORRENTE", saldoInicial: 0, cor: CORES_DEFAULT })
    setModalOpen(true)
  }

  const openEdit = (conta: Conta) => {
    setEditing(conta)
    reset({
      nome: conta.nome,
      tipo: conta.tipo,
      saldoInicial: conta.saldoInicial,
      cor: conta.cor,
    })
    setModalOpen(true)
  }

  const onSubmit = async (form: ContaInput) => {
    const payload: ContaInput = { ...form, saldoInicial: Number(form.saldoInicial) }
    try {
      if (editing) {
        await contasService.atualizar(editing.id, payload)
        toast.success("Conta atualizada!")
      } else {
        await contasService.criar(payload)
        toast.success("Conta criada!")
      }
      setModalOpen(false)
      refetch()
    } catch (err) {
      toast.error(getErrorMessage(err))
    }
  }

  const confirmDelete = async () => {
    if (!toDelete) return
    setDeleting(true)
    try {
      await contasService.remover(toDelete.id)
      toast.success("Conta removida!")
      setToDelete(null)
      refetch()
    } catch (err) {
      toast.error(getErrorMessage(err))
    } finally {
      setDeleting(false)
    }
  }

  return (
    <>
      <PageHeader
        title="Contas"
        subtitle="Gerencie suas contas e acompanhe o saldo atual"
        action={
          <Button icon={<Plus size={18} />} onClick={openCreate}>
            Nova conta
          </Button>
        }
      />

      {loading ? (
        <Grid>
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} $height="160px" $radius="16px" />
          ))}
        </Grid>
      ) : error ? (
        <EmptyState title="Erro ao carregar" description={error} action={<Button onClick={refetch}>Tentar novamente</Button>} />
      ) : contas.length === 0 ? (
        <EmptyState
          title="Nenhuma conta ainda"
          description="Crie sua primeira conta para comecar a registrar transacoes."
          icon={<Wallet size={30} />}
          action={<Button icon={<Plus size={18} />} onClick={openCreate}>Nova conta</Button>}
        />
      ) : (
        <Grid>
          {contas.map((conta, i) => (
            <AccountCard
              key={conta.id}
              $accent={conta.cor}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
            >
              <CardTop>
                <AccountIcon $accent={conta.cor}>
                  <Wallet size={22} />
                </AccountIcon>
                <CardActions>
                  <button onClick={() => openEdit(conta)} aria-label="Editar">
                    <Pencil size={16} />
                  </button>
                  <button onClick={() => setToDelete(conta)} aria-label="Excluir">
                    <Trash2 size={16} />
                  </button>
                </CardActions>
              </CardTop>
              <div>
                <strong style={{ fontSize: 16 }}>{conta.nome}</strong>
                <div style={{ fontSize: 12, color: "#9AA4B2", marginTop: 2 }}>
                  {TIPO_CONTA_LABEL[conta.tipo]}
                </div>
              </div>
              <Balance>
                <div className="label">Saldo atual</div>
                <div
                  className="value"
                  style={{ color: conta.saldoAtual < 0 ? "#EF4444" : undefined }}
                >
                  {formatCurrency(conta.saldoAtual)}
                </div>
                <div className="initial">Saldo inicial: {formatCurrency(conta.saldoInicial)}</div>
              </Balance>
            </AccountCard>
          ))}
        </Grid>
      )}

      <Modal
        open={modalOpen}
        title={editing ? "Editar conta" : "Nova conta"}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <FormGrid>
            <Field label="Nome" error={errors.nome?.message}>
              <Input
                placeholder="Ex.: Nubank"
                {...register("nome", { required: "Informe o nome" })}
              />
            </Field>

            <Field label="Tipo">
              <Select {...register("tipo")}>
                {(Object.keys(TIPO_CONTA_LABEL) as TipoConta[]).map((t) => (
                  <option key={t} value={t}>
                    {TIPO_CONTA_LABEL[t]}
                  </option>
                ))}
              </Select>
            </Field>

            <Field label="Saldo inicial (R$)" error={errors.saldoInicial?.message}>
              <Input
                type="number"
                step="0.01"
                {...register("saldoInicial", { required: "Informe o saldo inicial" })}
              />
            </Field>

            <Field label="Cor">
              <input type="hidden" {...register("cor")} />
              <ColorPicker value={cor} onChange={(c) => setValue("cor", c)} />
            </Field>

            <ModalActions>
              <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" loading={isSubmitting}>
                {editing ? "Salvar" : "Criar"}
              </Button>
            </ModalActions>
          </FormGrid>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!toDelete}
        message={`Deseja realmente excluir a conta "${toDelete?.nome}"? As transacoes associadas tambem serao removidas.`}
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </>
  )
}

export default Contas
