import { useCallback, useEffect, useState } from "react";

import { useAuth } from "../contexts/AuthContext";

import BulletinModal from "../components/BulletinModal";

import type { Bulletin, BoStatus, CreateBoData, BoFilters } from "../types/bo";

import type { Occurrence } from "../types/occurrence";

import {
  createBulletin,
  deleteBulletin,
  getBulletins,
  updateBulletin,
  updateBulletinStatus,
} from "../services/bo.service";

import { getOccurrences } from "../services/occurrence.service";

const statuses: BoStatus[] = [
  "RASCUNHO",
  "REGISTRADO",
  "EM_ANALISE",
  "CONCLUIDO",
  "CANCELADO",
];

const statusLabels: Record<BoStatus, string> = {
  RASCUNHO: "Rascunho",
  REGISTRADO: "Registrado",
  EM_ANALISE: "Em análise",
  CONCLUIDO: "Concluído",
  CANCELADO: "Cancelado",
};

const nextStatus: Partial<Record<BoStatus, BoStatus>> = {
  RASCUNHO: "REGISTRADO",
  REGISTRADO: "EM_ANALISE",
  EM_ANALISE: "CONCLUIDO",
};

function statusClass(status: BoStatus) {
  const classes: Record<BoStatus, string> = {
    RASCUNHO: "bo-draft",
    REGISTRADO: "bo-registered",
    EM_ANALISE: "bo-analysis",
    CONCLUIDO: "bo-completed",
    CANCELADO: "bo-cancelled",
  };

  return classes[status];
}

export default function Bulletins() {
  const { user } = useAuth();

  const [bulletins, setBulletins] = useState<Bulletin[]>([]);

  const [occurrences, setOccurrences] = useState<Occurrence[]>([]);

  const [search, setSearch] = useState("");

  const [status, setStatus] = useState<BoStatus | "">("");

  const [nature, setNature] = useState<BoFilters["nature"]>("");

  const [startDate, setStartDate] = useState("");

  const [endDate, setEndDate] = useState("");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [notice, setNotice] = useState("");

  const [modalMode, setModalMode] = useState<"create" | "edit" | "view" | null>(
    null,
  );

  const [selectedBulletin, setSelectedBulletin] = useState<Bulletin | null>(
    null,
  );

  const isManager = user?.role === "ADMIN" || user?.role === "GESTOR";

  const canCreate = isManager || user?.role === "AGENTE";

  const loadBulletins = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getBulletins({
        search: search || undefined,
        status: status || undefined,
        nature: nature || undefined,
        startDate: startDate || undefined,
        endDate: endDate || undefined,
      });

      setBulletins(data);
    } catch (error) {
      console.error(error);

      setError("Não foi possível carregar os boletins.");
    } finally {
      setLoading(false);
    }
  }, [search, status, nature, startDate, endDate]);

  async function loadOccurrences() {
    try {
      const data = await getOccurrences();
      setOccurrences(data);
    } catch (error) {
      console.error(error);

      setError("Não foi possível carregar as ocorrências relacionadas.");
    }
  }

  useEffect(() => {
    void loadBulletins();
  }, [loadBulletins]);

  useEffect(() => {
    void loadOccurrences();
  }, []);

  function openCreateModal() {
    setSelectedBulletin(null);
    setModalMode("create");
  }

  function openEditModal(bulletin: Bulletin) {
    setSelectedBulletin(bulletin);
    setModalMode("edit");
  }

  function openDetails(bulletin: Bulletin) {
    setSelectedBulletin(bulletin);
    setModalMode("view");
  }

  function closeModal() {
    setModalMode(null);
    setSelectedBulletin(null);
  }

  async function handleSave(data: CreateBoData) {
    if (selectedBulletin) {
      await updateBulletin(selectedBulletin._id, data);

      setNotice("Boletim atualizado com sucesso.");
    } else {
      await createBulletin(data);

      setNotice("Rascunho criado com sucesso.");
    }

    await loadBulletins();
  }

  async function handleAdvance(bulletin: Bulletin) {
    const destination = nextStatus[bulletin.status];

    if (!destination) {
      return;
    }

    const confirmation = window.confirm(
      `Deseja alterar o status de ${statusLabels[bulletin.status]} para ${statusLabels[destination]}?`,
    );

    if (!confirmation) {
      return;
    }

    try {
      await updateBulletinStatus(bulletin._id, destination);

      setNotice(`Boletim ${bulletin.protocolNumber} atualizado.`);

      await loadBulletins();
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "Não foi possível tramitar o boletim.",
      );
    }
  }

  async function handleCancel(bulletin: Bulletin) {
    if (!isManager) {
      return;
    }

    const confirmation = window.confirm(
      `Deseja cancelar o boletim ${bulletin.protocolNumber}?`,
    );

    if (!confirmation) {
      return;
    }

    try {
      await updateBulletinStatus(
        bulletin._id,
        "CANCELADO",
        "Cancelamento administrativo simulado.",
      );

      setNotice("Boletim cancelado.");
      await loadBulletins();
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "Não foi possível cancelar o boletim.",
      );
    }
  }

  async function handleDelete(bulletin: Bulletin) {
    if (user?.role !== "ADMIN" || bulletin.status !== "RASCUNHO") {
      return;
    }

    const confirmation = window.confirm(
      `Deseja excluir o rascunho ${bulletin.protocolNumber}?`,
    );

    if (!confirmation) {
      return;
    }

    try {
      await deleteBulletin(bulletin._id);

      setNotice("Rascunho excluído.");
      await loadBulletins();
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "Não foi possível excluir o boletim.",
      );
    }
  }

  function canAgentRegister(bulletin: Bulletin) {
    return (
      user?.role === "AGENTE" &&
      bulletin.status === "RASCUNHO" &&
      bulletin.createdBy?._id === user.id
    );
  }

  function canAdvance(bulletin: Bulletin) {
    if (!nextStatus[bulletin.status]) {
      return false;
    }

    return isManager || canAgentRegister(bulletin);
  }

  const totalDrafts = bulletins.filter(
    (item) => item.status === "RASCUNHO",
  ).length;

  const totalAnalysis = bulletins.filter(
    (item) => item.status === "EM_ANALISE",
  ).length;

  const totalCompleted = bulletins.filter(
    (item) => item.status === "CONCLUIDO",
  ).length;

  return (
    <section className="bulletins-page">
      <div className="page-header">
        <div>
          <h2>Boletins de Ocorrência</h2>

          <p>Gestão e tramitação de registros administrativos simulados.</p>
        </div>

        {canCreate && <button onClick={openCreateModal}>+ Novo boletim</button>}
      </div>

      <div className="bo-summary">
        <div className="bo-summary-card">
          <span>Total encontrado</span>
          <strong>{bulletins.length}</strong>
        </div>

        <div className="bo-summary-card">
          <span>Rascunhos</span>
          <strong>{totalDrafts}</strong>
        </div>

        <div className="bo-summary-card">
          <span>Em análise</span>
          <strong>{totalAnalysis}</strong>
        </div>

        <div className="bo-summary-card">
          <span>Concluídos</span>
          <strong>{totalCompleted}</strong>
        </div>
      </div>

      <div className="users-filters bo-filters">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Buscar protocolo, título, comunicante ou local..."
        />

        <select
          value={status}
          onChange={(event) => setStatus(event.target.value as BoStatus | "")}
        >
          <option value="">Todos os status</option>

          {statuses.map((item) => (
            <option key={item} value={item}>
              {statusLabels[item]}
            </option>
          ))}
        </select>

        <select
          value={nature}
          onChange={(e) => setNature(e.target.value as BoFilters["nature"])}
        >
          <option value="">Todas as naturezas</option>

          {[
            "ABORDAGEM",
            "ACIDENTE",
            "FURTO",
            "ROUBO",
            "DANO",
            "PERTURBACAO",
            "DESAPARECIMENTO",
            "OUTRA",
          ].map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <input
          type="date"
          aria-label="Data inicial"
          value={startDate}
          onChange={(event) => setStartDate(event.target.value)}
        />

        <input
          type="date"
          aria-label="Data final"
          value={endDate}
          onChange={(event) => setEndDate(event.target.value)}
        />
      </div>

      {error && (
        <div className="login-error">
          {error}
          <button type="button" onClick={() => setError("")}>
            ×
          </button>
        </div>
      )}

      {notice && (
        <div className="bo-notice">
          {notice}
          <button type="button" onClick={() => setNotice("")}>
            ×
          </button>
        </div>
      )}

      {loading ? (
        <div className="loading-box">Carregando boletins...</div>
      ) : (
        <div className="users-table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>Protocolo</th>
                <th>Título</th>
                <th>Natureza</th>
                <th>Evento</th>
                <th>Comunicante</th>
                <th>Status</th>
                <th>Responsável</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {bulletins.length === 0 ? (
                <tr>
                  <td colSpan={8}>Nenhum boletim encontrado.</td>
                </tr>
              ) : (
                bulletins.map((bulletin) => {
                  const canEdit = isManager && bulletin.status === "RASCUNHO";

                  const canDelete =
                    user?.role === "ADMIN" && bulletin.status === "RASCUNHO";

                  return (
                    <tr key={bulletin._id}>
                      <td>
                        <strong className="bo-protocol-table">
                          {bulletin.protocolNumber}
                        </strong>
                      </td>

                      <td>{bulletin.title}</td>

                      <td>{bulletin.nature}</td>

                      <td>
                        {new Date(bulletin.eventDateTime).toLocaleString(
                          "pt-BR",
                        )}
                      </td>

                      <td>{bulletin.reporterName}</td>

                      <td>
                        <span
                          className={`bo-status ${statusClass(
                            bulletin.status,
                          )}`}
                        >
                          {statusLabels[bulletin.status]}
                        </span>
                      </td>

                      <td>{bulletin.createdBy?.name ?? "-"}</td>

                      <td>
                        <div className="user-actions bo-actions">
                          <button onClick={() => openDetails(bulletin)}>
                            Ver
                          </button>

                          {canEdit && (
                            <button onClick={() => openEditModal(bulletin)}>
                              Editar
                            </button>
                          )}

                          {canAdvance(bulletin) && (
                            <button onClick={() => handleAdvance(bulletin)}>
                              Avançar
                            </button>
                          )}

                          {isManager &&
                            bulletin.status !== "CONCLUIDO" &&
                            bulletin.status !== "CANCELADO" && (
                              <button onClick={() => handleCancel(bulletin)}>
                                Cancelar
                              </button>
                            )}

                          {canDelete && (
                            <button
                              className="danger-button"
                              onClick={() => handleDelete(bulletin)}
                            >
                              Excluir
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}

      {modalMode && (
        <BulletinModal
          mode={modalMode}
          bulletin={selectedBulletin}
          occurrences={occurrences}
          onClose={closeModal}
          onSave={modalMode === "view" ? undefined : handleSave}
        />
      )}
    </section>
  );
}
