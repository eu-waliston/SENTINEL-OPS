import { useEffect, useState } from "react";

import { useAuth } from "../contexts/AuthContext";

import { getVehicles } from "../services/vehicle.service";

import {
  createOccurrence,
  deleteOccurrence,
  getOccurrences,
  updateOccurrence,
  updateOccurrenceStatus,
} from "../services/occurrence.service";

import type { Vehicle } from "../types/vehicle";

import type {
  CreateOccurrenceData,
  Occurrence,
  OccurrencePriority,
  OccurrenceStatus,
  OccurrenceType,
} from "../types/occurrence";

import OccurrenceModal from "../components/OccurrenceModal";

/* =========================================================
   CONSTANTES
   ========================================================= */

const statuses: OccurrenceStatus[] = [
  "ABERTA",
  "EM_ANDAMENTO",
  "RESOLVIDA",
  "ARQUIVADA",
  "CANCELADA",
];

const priorities: OccurrencePriority[] = ["BAIXA", "MEDIA", "ALTA", "CRITICA"];

const types: OccurrenceType[] = [
  "ABORDAGEM",
  "ACIDENTE",
  "FURTO",
  "ROUBO",
  "DANO",
  "PERTURBACAO",
  "DESAPARECIMENTO",
  "OUTRA",
];

/* =========================================================
   COMPONENTE PRINCIPAL
   ========================================================= */

export default function Occurrences() {
  const { user } = useAuth();

  /* =======================================================
     PERMISSÕES
     ======================================================= */

  const canCreate =
    user?.role === "ADMIN" ||
    user?.role === "GESTOR" ||
    user?.role === "AGENTE";

  const canEdit = canCreate;

  const canDelete = user?.role === "ADMIN" || user?.role === "GESTOR";

  /* =======================================================
     ESTADOS
     ======================================================= */

  const [occurrences, setOccurrences] = useState<Occurrence[]>([]);

  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  const [search, setSearch] = useState("");

  const [status, setStatus] = useState<OccurrenceStatus | "">("");

  const [priority, setPriority] = useState<OccurrencePriority | "">("");

  const [type, setType] = useState<OccurrenceType | "">("");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [editingOccurrence, setEditingOccurrence] = useState<Occurrence | null>(
    null,
  );

  /* =======================================================
     CARREGAR OCORRÊNCIAS
     ======================================================= */

  async function loadOccurrences() {
    try {
      setLoading(true);
      setError("");

      const data = await getOccurrences({
        search: search.trim() || undefined,
        status: status || undefined,
        priority: priority || undefined,
        type: type || undefined,
      });

      setOccurrences(data);
    } catch (error) {
      console.error("Erro ao carregar ocorrências:", error);

      setError("Não foi possível carregar as ocorrências.");
    } finally {
      setLoading(false);
    }
  }

  /* =======================================================
     CARREGAR VEÍCULOS
     ======================================================= */

  async function loadVehicles() {
    try {
      const data = await getVehicles();

      setVehicles(data);
    } catch (error) {
      console.error("Erro ao carregar veículos:", error);

      setError("Não foi possível carregar os veículos.");
    }
  }

  /* =======================================================
     ALTERAR STATUS
     ======================================================= */

  async function handleStatus(occurrence: Occurrence) {
    if (!canEdit) return;

    let nextStatus: OccurrenceStatus;

    if (occurrence.status === "ABERTA") {
      nextStatus = "EM_ANDAMENTO";
    } else if (occurrence.status === "EM_ANDAMENTO") {
      nextStatus = "RESOLVIDA";
    } else {
      return;
    }

    try {
      setError("");

      await updateOccurrenceStatus(occurrence._id, nextStatus);

      await loadOccurrences();
    } catch (error) {
      console.error("Erro ao alterar status:", error);

      setError("Não foi possível alterar o status da ocorrência.");
    }
  }

  /* =======================================================
     EXCLUIR OCORRÊNCIA
     ======================================================= */

  async function handleDelete(occurrence: Occurrence) {
    if (!canDelete) return;

    const confirmed = window.confirm(
      `Deseja realmente excluir a ocorrência "${occurrence.title}"?`,
    );

    if (!confirmed) return;

    try {
      setError("");

      await deleteOccurrence(occurrence._id);

      await loadOccurrences();
    } catch (error) {
      console.error("Erro ao excluir ocorrência:", error);

      setError("Não foi possível excluir a ocorrência.");
    }
  }

  /* =======================================================
     MODAL - CRIAR
     ======================================================= */

  function openCreateModal() {
    if (!canCreate) return;

    setEditingOccurrence(null);
    setShowModal(true);
  }

  /* =======================================================
     MODAL - EDITAR
     ======================================================= */

  function openEditModal(occurrence: Occurrence) {
    if (!canEdit) return;

    setEditingOccurrence(occurrence);
    setShowModal(true);
  }

  /* =======================================================
     MODAL - FECHAR
     ======================================================= */

  function closeModal() {
    setShowModal(false);
    setEditingOccurrence(null);
  }

  /* =======================================================
     SALVAR OCORRÊNCIA
     ======================================================= */

  async function handleSaveOccurrence(data: CreateOccurrenceData) {
    try {
      setError("");

      if (editingOccurrence) {
        await updateOccurrence(editingOccurrence._id, data);
      } else {
        await createOccurrence(data);
      }

      closeModal();

      await loadOccurrences();
    } catch (error) {
      console.error("Erro ao salvar ocorrência:", error);

      setError("Não foi possível salvar a ocorrência.");

      throw error;
    }
  }

  /* =======================================================
     EFEITOS
     ======================================================= */

  useEffect(() => {
    loadOccurrences();
  }, [search, status, priority, type]);

  useEffect(() => {
    loadVehicles();
  }, []);

  /* =======================================================
     RENDERIZAÇÃO
     ======================================================= */

  return (
    <section className="occurrences-page">
      {/* CABEÇALHO */}

      <div className="page-header">
        <div>
          <h2>Ocorrências</h2>

          <p>Registro e acompanhamento de ocorrências simuladas.</p>
        </div>

        {canCreate && (
          <button onClick={openCreateModal}>+ Nova ocorrência</button>
        )}
      </div>

      {/* FILTROS */}

      <div className="users-filters">
        <input
          type="text"
          placeholder="Buscar ocorrência..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={status}
          onChange={(event) =>
            setStatus(event.target.value as OccurrenceStatus | "")
          }
        >
          <option value="">Todos os status</option>

          {statuses.map((item) => (
            <option key={item} value={item}>
              {item.replace("_", " ")}
            </option>
          ))}
        </select>

        <select
          value={priority}
          onChange={(event) =>
            setPriority(event.target.value as OccurrencePriority | "")
          }
        >
          <option value="">Todas as prioridades</option>

          {priorities.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={type}
          onChange={(event) =>
            setType(event.target.value as OccurrenceType | "")
          }
        >
          <option value="">Todos os tipos</option>

          {types.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {/* MENSAGEM DE ERRO */}

      {error && (
        <div className="login-error" role="alert">
          {error}
        </div>
      )}

      {/* TABELA */}

      {loading ? (
        <div className="loading-box">Carregando ocorrências...</div>
      ) : (
        <div className="users-table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>Título</th>
                <th>Tipo</th>
                <th>Prioridade</th>
                <th>Status</th>
                <th>Data</th>
                <th>Local</th>
                <th>Veículo</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {occurrences.length === 0 ? (
                <tr>
                  <td colSpan={8}>Nenhuma ocorrência encontrada.</td>
                </tr>
              ) : (
                occurrences.map((occurrence) => (
                  <tr key={occurrence._id}>
                    {/* TÍTULO */}

                    <td>
                      <strong>{occurrence.title}</strong>
                    </td>

                    {/* TIPO */}

                    <td>{occurrence.type}</td>

                    {/* PRIORIDADE */}

                    <td>{occurrence.priority}</td>

                    {/* STATUS */}

                    <td>
                      <span
                        className={
                          occurrence.status === "RESOLVIDA" ||
                          occurrence.status === "ARQUIVADA"
                            ? "status-active"
                            : "status-inactive"
                        }
                      >
                        {occurrence.status.replace("_", " ")}
                      </span>
                    </td>

                    {/* DATA */}

                    <td>
                      {new Date(occurrence.dateTime).toLocaleString("pt-BR")}
                    </td>

                    {/* LOCAL */}

                    <td>{occurrence.location || "-"}</td>

                    {/* VEÍCULO */}

                    <td>{occurrence.vehicle?.plate || "-"}</td>

                    {/* AÇÕES */}

                    <td>
                      <div className="user-actions">
                        {canEdit && (
                          <>
                            <button onClick={() => openEditModal(occurrence)}>
                              Editar
                            </button>

                            {(occurrence.status === "ABERTA" ||
                              occurrence.status === "EM_ANDAMENTO") && (
                              <button onClick={() => handleStatus(occurrence)}>
                                {occurrence.status === "ABERTA"
                                  ? "Iniciar"
                                  : "Resolver"}
                              </button>
                            )}
                          </>
                        )}

                        {canDelete && (
                          <button
                            className="danger-button"
                            onClick={() => handleDelete(occurrence)}
                          >
                            Excluir
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* MODAL */}

      {showModal && (
        <OccurrenceModal
          occurrence={editingOccurrence}
          vehicles={vehicles}
          onClose={closeModal}
          onSave={handleSaveOccurrence}
        />
      )}
    </section>
  );
}
