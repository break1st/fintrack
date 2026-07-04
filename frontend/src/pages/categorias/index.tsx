import React, { useMemo, useState } from "react"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"
import { Plus, Pencil, Trash2, TrendingUp, TrendingDown, Tags } from "lucide-react"

import PageHeader from "@components/page-header"
import Button from "@components/button"
import Modal from "@components/modal"
import ConfirmDialog from "@components/confirm-dialog"
import EmptyState from "@components/empty"
import Skeleton from "@components/skeleton"
import CategoryIcon from "@components/icon"
import ColorPicker from "@components/color-picker"
import IconPicker from "@components/icon-picker"
import { Field, Input, Select } from "@components/form"

import { useApi } from "@hooks/useApi"
import { categoriasService } from "@services/categorias"
import { getErrorMessage } from "@lib/api"
import { Categoria, CategoriaInput, TipoCategoria } from "@utils/types"
import { formatCurrency } from "@utils/format"

import {
  Section,
  SectionTitle,
  Grid,
  CategoryCard,
  IconCircle,
  FormGrid,
  ModalActions,
} from "./styles"

const Categorias: React.FC = () => {
  const { data, loading, error, refetch } = useApi<Categoria[]>(() => categoriasService.listar())
  const categorias = data ?? []

  const receitas = useMemo(() => categorias.filter((c) => c.tipo === "RECEITA"), [categorias])
  const despesas = useMemo(() => categorias.filter((c) => c.tipo === "DESPESA"), [categorias])

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Categoria | null>(null)
  const [toDelete, setToDelete] = useState<Categoria | null>(null)
  const [deleting, setDeleting] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CategoriaInput>()

  const cor = watch("cor") || "#338BF2"
  const icone = watch("icone") || "tag"
  const tipo = watch("tipo")

  const openCreate = (tipoInicial: TipoCategoria) => {
    setEditing(null)
    reset({ nome: "", tipo: tipoInicial, cor: "#338BF2", icone: "wallet", orcamentoMensal: null })
    setModalOpen(true)
  }

  const openEdit = (categoria: Categoria) => {
    setEditing(categoria)
    reset({ ...categoria })
    setModalOpen(true)
  }

  const onSubmit = async (form: CategoriaInput) => {
    const payload: CategoriaInput = {
      ...form,
      // Orcamento so faz sentido para despesas; converte vazio em null.
      orcamentoMensal:
        form.tipo === "DESPESA" && form.orcamentoMensal
          ? Number(form.orcamentoMensal)
          : null,
    }
    try {
      if (editing) {
        await categoriasService.atualizar(editing.id, payload)
        toast.success("Categoria atualizada!")
      } else {
        await categoriasService.criar(payload)
        toast.success("Categoria criada!")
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
      await categoriasService.remover(toDelete.id)
      toast.success("Categoria removida!")
      setToDelete(null)
      refetch()
    } catch (err) {
      toast.error(getErrorMessage(err))
    } finally {
      setDeleting(false)
    }
  }

  const renderGrid = (lista: Categoria[]) => (
    <Grid>
      {lista.map((cat, i) => (
        <CategoryCard
          key={cat.id}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25, delay: i * 0.03 }}
        >
          <IconCircle $color={cat.cor}>
            <CategoryIcon name={cat.icone} size={22} />
          </IconCircle>
          <div className="info">
            <strong>{cat.nome}</strong>
            <span>
              {cat.orcamentoMensal
                ? `Orcamento: ${formatCurrency(cat.orcamentoMensal)}`
                : "Sem orcamento"}
            </span>
          </div>
          <div className="actions">
            <button onClick={() => openEdit(cat)} aria-label="Editar">
              <Pencil size={15} />
            </button>
            <button onClick={() => setToDelete(cat)} aria-label="Excluir">
              <Trash2 size={15} />
            </button>
          </div>
        </CategoryCard>
      ))}
    </Grid>
  )

  return (
    <>
      <PageHeader title="Categorias" subtitle="Organize suas receitas e despesas" />

      {loading ? (
        <Grid>
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} $height="78px" $radius="12px" />
          ))}
        </Grid>
      ) : error ? (
        <EmptyState title="Erro ao carregar" description={error} action={<Button onClick={refetch}>Tentar novamente</Button>} />
      ) : categorias.length === 0 ? (
        <EmptyState
          title="Nenhuma categoria"
          description="Crie categorias para classificar suas transacoes."
          icon={<Tags size={30} />}
          action={<Button icon={<Plus size={18} />} onClick={() => openCreate("DESPESA")}>Nova categoria</Button>}
        />
      ) : (
        <>
          <Section>
            <SectionTitle>
              <TrendingUp size={20} color="#16A34A" /> Receitas <span>({receitas.length})</span>
              <Button
                variant="ghost"
                icon={<Plus size={16} />}
                onClick={() => openCreate("RECEITA")}
                style={{ marginLeft: "auto" }}
              >
                Adicionar
              </Button>
            </SectionTitle>
            {receitas.length ? renderGrid(receitas) : <EmptyState title="Sem categorias de receita" />}
          </Section>

          <Section>
            <SectionTitle>
              <TrendingDown size={20} color="#EF4444" /> Despesas <span>({despesas.length})</span>
              <Button
                variant="ghost"
                icon={<Plus size={16} />}
                onClick={() => openCreate("DESPESA")}
                style={{ marginLeft: "auto" }}
              >
                Adicionar
              </Button>
            </SectionTitle>
            {despesas.length ? renderGrid(despesas) : <EmptyState title="Sem categorias de despesa" />}
          </Section>
        </>
      )}

      <Modal
        open={modalOpen}
        title={editing ? "Editar categoria" : "Nova categoria"}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <FormGrid>
            <Field label="Nome" error={errors.nome?.message}>
              <Input placeholder="Ex.: Alimentacao" {...register("nome", { required: "Informe o nome" })} />
            </Field>

            <Field label="Tipo">
              <Select {...register("tipo")}>
                <option value="RECEITA">Receita</option>
                <option value="DESPESA">Despesa</option>
              </Select>
            </Field>

            {tipo === "DESPESA" && (
              <Field label="Orcamento mensal (R$) — opcional">
                <Input
                  type="number"
                  step="0.01"
                  placeholder="Ex.: 800.00"
                  {...register("orcamentoMensal")}
                />
              </Field>
            )}

            <Field label="Cor">
              <input type="hidden" {...register("cor")} />
              <ColorPicker value={cor} onChange={(c) => setValue("cor", c)} />
            </Field>

            <Field label="Icone">
              <input type="hidden" {...register("icone")} />
              <IconPicker value={icone} onChange={(ic) => setValue("icone", ic)} />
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
        message={`Deseja excluir a categoria "${toDelete?.nome}"?`}
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </>
  )
}

export default Categorias
