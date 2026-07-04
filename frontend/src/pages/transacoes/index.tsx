import React, { useMemo, useReducer, useState } from "react"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ArrowLeftRight,
} from "lucide-react"

import PageHeader from "@components/page-header"
import Button from "@components/button"
import Modal from "@components/modal"
import ConfirmDialog from "@components/confirm-dialog"
import EmptyState from "@components/empty"
import Skeleton from "@components/skeleton"
import CategoryIcon from "@components/icon"
import { Field, Input, Select } from "@components/form"

import { useApi } from "@hooks/useApi"
import { useDebounce } from "@hooks/useDebounce"
import { useTransacoes } from "@hooks/useTransacoes"
import { contasService } from "@services/contas"
import { categoriasService } from "@services/categorias"
import { transacoesService } from "@services/transacoes"
import { getErrorMessage } from "@lib/api"
import { Conta, Categoria, Transacao, TransacaoInput, TipoTransacao } from "@utils/types"
import { formatCurrency, formatDateShort } from "@utils/format"
import { today } from "@utils/date"

import {
  Toolbar,
  SearchBox,
  FilterBar,
  TableCard,
  TableScroll,
  Table,
  CatDot,
  Amount,
  Pagination,
  FormGrid,
  Row,
  ModalActions,
} from "./styles"

const PAGE_SIZE = 8

// ===================== useReducer: estado complexo de filtros/ordenacao =====================
type SortKey = "data" | "descricao" | "valor"

interface FiltersState {
  busca: string
  tipo: "" | TipoTransacao
  contaId: string
  categoriaId: string
  dataInicio: string
  dataFim: string
  sortKey: SortKey
  sortDir: "asc" | "desc"
  page: number
}

type FiltersAction =
  | { type: "SET_FIELD"; field: keyof FiltersState; value: string }
  | { type: "TOGGLE_SORT"; key: SortKey }
  | { type: "SET_PAGE"; page: number }
  | { type: "RESET" }

const initialFilters: FiltersState = {
  busca: "",
  tipo: "",
  contaId: "",
  categoriaId: "",
  dataInicio: "",
  dataFim: "",
  sortKey: "data",
  sortDir: "desc",
  page: 1,
}

function filtersReducer(state: FiltersState, action: FiltersAction): FiltersState {
  switch (action.type) {
    case "SET_FIELD":
      // Qualquer mudanca de filtro volta para a primeira pagina.
      return { ...state, [action.field]: action.value, page: 1 }
    case "TOGGLE_SORT":
      return {
        ...state,
        sortKey: action.key,
        sortDir: state.sortKey === action.key && state.sortDir === "asc" ? "desc" : "asc",
      }
    case "SET_PAGE":
      return { ...state, page: action.page }
    case "RESET":
      return initialFilters
    default:
      return state
  }
}

const Transacoes: React.FC = () => {
  const [filters, dispatch] = useReducer(filtersReducer, initialFilters)
  const debouncedBusca = useDebounce(filters.busca, 400)

  // Dados auxiliares para dropdowns e formulario.
  const { data: contas } = useApi<Conta[]>(() => contasService.listar())
  const { data: categorias } = useApi<Categoria[]>(() => categoriasService.listar())

  // Filtros aplicados no servidor (memoizados para servir de dependencia estavel).
  const filtrosServidor = useMemo(
    () => ({
      tipo: filters.tipo || undefined,
      contaId: filters.contaId ? Number(filters.contaId) : undefined,
      categoriaId: filters.categoriaId ? Number(filters.categoriaId) : undefined,
      dataInicio: filters.dataInicio || undefined,
      dataFim: filters.dataFim || undefined,
    }),
    [filters.tipo, filters.contaId, filters.categoriaId, filters.dataInicio, filters.dataFim],
  )

  const { transacoes, loading, error, refetch } = useTransacoes(filtrosServidor)

  // Busca textual (client-side) + ordenacao, memoizadas.
  const processadas = useMemo(() => {
    const termo = debouncedBusca.trim().toLowerCase()
    const filtradas = termo
      ? transacoes.filter((t) => t.descricao.toLowerCase().includes(termo))
      : transacoes

    const dir = filters.sortDir === "asc" ? 1 : -1
    return [...filtradas].sort((a, b) => {
      if (filters.sortKey === "valor") return (a.valor - b.valor) * dir
      if (filters.sortKey === "descricao") return a.descricao.localeCompare(b.descricao) * dir
      return a.data.localeCompare(b.data) * dir
    })
  }, [transacoes, debouncedBusca, filters.sortKey, filters.sortDir])

  const totalPages = Math.max(1, Math.ceil(processadas.length / PAGE_SIZE))
  const pageSafe = Math.min(filters.page, totalPages)
  const pageItems = processadas.slice((pageSafe - 1) * PAGE_SIZE, pageSafe * PAGE_SIZE)

  // ----- Modal de formulario -----
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Transacao | null>(null)
  const [toDelete, setToDelete] = useState<Transacao | null>(null)
  const [deleting, setDeleting] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TransacaoInput>()

  const openCreate = () => {
    setEditing(null)
    reset({
      descricao: "",
      valor: 0,
      data: today(),
      tipo: "DESPESA",
      contaId: contas?.[0]?.id,
      categoriaId: categorias?.[0]?.id,
    })
    setModalOpen(true)
  }

  const openEdit = (t: Transacao) => {
    setEditing(t)
    reset({
      descricao: t.descricao,
      valor: t.valor,
      data: t.data,
      tipo: t.tipo,
      contaId: t.contaId,
      categoriaId: t.categoriaId,
    })
    setModalOpen(true)
  }

  const onSubmit = async (form: TransacaoInput) => {
    const payload: TransacaoInput = {
      ...form,
      valor: Number(form.valor),
      contaId: Number(form.contaId),
      categoriaId: Number(form.categoriaId),
    }
    try {
      if (editing) {
        await transacoesService.atualizar(editing.id, payload)
        toast.success("Transacao atualizada!")
      } else {
        await transacoesService.criar(payload)
        toast.success("Transacao registrada!")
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
      await transacoesService.remover(toDelete.id)
      toast.success("Transacao removida!")
      setToDelete(null)
      refetch()
    } catch (err) {
      toast.error(getErrorMessage(err))
    } finally {
      setDeleting(false)
    }
  }

  const sortIcon = (key: SortKey) => {
    if (filters.sortKey !== key) return <ArrowUpDown size={14} />
    return filters.sortDir === "asc" ? <ArrowUp size={14} /> : <ArrowDown size={14} />
  }

  const setField = (field: keyof FiltersState, value: string) =>
    dispatch({ type: "SET_FIELD", field, value })

  return (
    <>
      <PageHeader
        title="Transacoes"
        subtitle="Registre e filtre suas movimentacoes"
        action={
          <Button icon={<Plus size={18} />} onClick={openCreate}>
            Nova transacao
          </Button>
        }
      />

      <Toolbar>
        <SearchBox>
          <Search size={18} />
          <Input
            placeholder="Buscar por descricao..."
            value={filters.busca}
            onChange={(e) => setField("busca", e.target.value)}
          />
        </SearchBox>
        <Button variant="secondary" onClick={() => dispatch({ type: "RESET" })}>
          Limpar filtros
        </Button>
      </Toolbar>

      <FilterBar>
        <Select value={filters.tipo} onChange={(e) => setField("tipo", e.target.value)}>
          <option value="">Todos os tipos</option>
          <option value="RECEITA">Receitas</option>
          <option value="DESPESA">Despesas</option>
        </Select>
        <Select value={filters.contaId} onChange={(e) => setField("contaId", e.target.value)}>
          <option value="">Todas as contas</option>
          {contas?.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nome}
            </option>
          ))}
        </Select>
        <Select value={filters.categoriaId} onChange={(e) => setField("categoriaId", e.target.value)}>
          <option value="">Todas as categorias</option>
          {categorias?.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nome}
            </option>
          ))}
        </Select>
        <Input
          type="date"
          value={filters.dataInicio}
          onChange={(e) => setField("dataInicio", e.target.value)}
        />
        <Input
          type="date"
          value={filters.dataFim}
          onChange={(e) => setField("dataFim", e.target.value)}
        />
      </FilterBar>

      {loading ? (
        <Skeleton $height="420px" $radius="16px" />
      ) : error ? (
        <EmptyState title="Erro ao carregar" description={error} action={<Button onClick={refetch}>Tentar novamente</Button>} />
      ) : processadas.length === 0 ? (
        <EmptyState
          title="Nenhuma transacao encontrada"
          description="Ajuste os filtros ou registre uma nova transacao."
          icon={<ArrowLeftRight size={30} />}
          action={<Button icon={<Plus size={18} />} onClick={openCreate}>Nova transacao</Button>}
        />
      ) : (
        <TableCard>
          <TableScroll>
            <Table>
              <thead>
                <tr>
                  <th
                    className="sortable"
                    onClick={() => dispatch({ type: "TOGGLE_SORT", key: "descricao" })}
                  >
                    <span className="th-inner">Descricao {sortIcon("descricao")}</span>
                  </th>
                  <th>Conta</th>
                  <th
                    className="sortable"
                    onClick={() => dispatch({ type: "TOGGLE_SORT", key: "data" })}
                  >
                    <span className="th-inner">Data {sortIcon("data")}</span>
                  </th>
                  <th
                    className="sortable"
                    onClick={() => dispatch({ type: "TOGGLE_SORT", key: "valor" })}
                  >
                    <span className="th-inner">Valor {sortIcon("valor")}</span>
                  </th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {pageItems.map((t) => (
                  <tr key={t.id}>
                    <td className="desc">
                      <CatDot $color={t.categoriaCor ?? "#94a3b8"}>
                        <CategoryIcon name={t.categoriaIcone} size={16} />
                      </CatDot>
                      <div>
                        {t.descricao}
                        <div style={{ fontSize: 12, color: "#9AA4B2", fontWeight: 400 }}>
                          {t.categoriaNome}
                        </div>
                      </div>
                    </td>
                    <td>{t.contaNome}</td>
                    <td>{formatDateShort(t.data)}</td>
                    <td>
                      <Amount $income={t.tipo === "RECEITA"}>
                        {t.tipo === "RECEITA" ? "+" : "-"} {formatCurrency(t.valor)}
                      </Amount>
                    </td>
                    <td>
                      <div className="row-actions">
                        <button onClick={() => openEdit(t)} aria-label="Editar">
                          <Pencil size={15} />
                        </button>
                        <button onClick={() => setToDelete(t)} aria-label="Excluir">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </TableScroll>

          <Pagination>
            <span className="info">
              {processadas.length} transacao(oes) — pagina {pageSafe} de {totalPages}
            </span>
            <div className="controls">
              <button
                disabled={pageSafe <= 1}
                onClick={() => dispatch({ type: "SET_PAGE", page: pageSafe - 1 })}
              >
                Anterior
              </button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  className={i + 1 === pageSafe ? "active" : ""}
                  onClick={() => dispatch({ type: "SET_PAGE", page: i + 1 })}
                >
                  {i + 1}
                </button>
              ))}
              <button
                disabled={pageSafe >= totalPages}
                onClick={() => dispatch({ type: "SET_PAGE", page: pageSafe + 1 })}
              >
                Proxima
              </button>
            </div>
          </Pagination>
        </TableCard>
      )}

      <Modal
        open={modalOpen}
        title={editing ? "Editar transacao" : "Nova transacao"}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <FormGrid>
            <Field label="Descricao" error={errors.descricao?.message}>
              <Input
                placeholder="Ex.: Supermercado"
                {...register("descricao", { required: "Informe a descricao" })}
              />
            </Field>

            <Row>
              <Field label="Valor (R$)" error={errors.valor?.message}>
                <Input
                  type="number"
                  step="0.01"
                  {...register("valor", {
                    required: "Informe o valor",
                    min: { value: 0.01, message: "Deve ser positivo" },
                  })}
                />
              </Field>
              <Field label="Data" error={errors.data?.message}>
                <Input type="date" {...register("data", { required: "Informe a data" })} />
              </Field>
            </Row>

            <Row>
              <Field label="Tipo">
                <Select {...register("tipo")}>
                  <option value="DESPESA">Despesa</option>
                  <option value="RECEITA">Receita</option>
                </Select>
              </Field>
              <Field label="Conta">
                <Select {...register("contaId", { required: true })}>
                  {contas?.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nome}
                    </option>
                  ))}
                </Select>
              </Field>
            </Row>

            <Field label="Categoria">
              <Select {...register("categoriaId", { required: true })}>
                {categorias?.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nome} ({c.tipo === "RECEITA" ? "Receita" : "Despesa"})
                  </option>
                ))}
              </Select>
            </Field>

            <ModalActions>
              <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" loading={isSubmitting}>
                {editing ? "Salvar" : "Registrar"}
              </Button>
            </ModalActions>
          </FormGrid>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!toDelete}
        message={`Deseja excluir a transacao "${toDelete?.descricao}"?`}
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </>
  )
}

export default Transacoes
