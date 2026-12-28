import { useCallback, useEffect, useState } from "react";

import { useAuth } from "../contexts/AuthContext";

import PersonModal from "../components/PersonModal";
import PersonDetailsModal from "../components/PersonDetailsModal";

import type {
  Person,
  PersonLink,
  PersonStatus,
  CreatePersonData,
  CreatePersonLinkData,
} from "../types/person";

import type { Occurrence } from "../types/occurrence";
import type { Bulletin } from "../types/bo";

import {
  createPerson,
  createPersonLink,
  deletePersonLink,
  getPeople,
  getPersonLinks,
  updatePerson,
  updatePersonStatus,
} from "../services/person.service";

import { getOccurrences } from "../services/occurrence.service";

import { getBulletins } from "../services/bo.service";

const statuses: PersonStatus[] = ["ATIVO", "INATIVO", "ARQUIVADO"];

function statusClass(status: PersonStatus) {
  const classes: Record<PersonStatus, string> = {
    ATIVO: "person-active",
    INATIVO: "person-inactive",
    ARQUIVADO: "person-archived",
  };

  return classes[status];
}

export default function People() {
  const { user } = useAuth();

  const isManager = user?.role === "ADMIN" || user?.role === "GESTOR";

  const canCreate = isManager || user?.role === "AGENTE";

  const canManageLinks = isManager || user?.role === "AGENTE";

  const [people, setPeople] = useState<Person[]>([]);

  const [occurrences, setOccurrences] = useState<Occurrence[]>([]);

  const [bulletins, setBulletins] = useState<Bulletin[]>([]);

  const [links, setLinks] = useState<PersonLink[]>([]);

  const [search, setSearch] = useState("");

  const [status, setStatus] = useState<PersonStatus | "">("");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [notice, setNotice] = useState("");

  const [personModalMode, setPersonModalMode] = useState<
    "create" | "edit" | null
  >(null);

  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);

  const [detailsOpen, setDetailsOpen] = useState(false);

  const loadPeople = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getPeople({
        search: search || undefined,
        status: status || undefined,
      });

      setPeople(data);
    } catch (error) {
      console.error(error);

      setError("Não foi possível carregar os cadastros.");
    } finally {
      setLoading(false);
    }
  }, [search, status]);

  async function loadReferences() {
    try {
      const [occurrenceData, bulletinData] = await Promise.all([
        getOccurrences(),
        getBulletins(),
      ]);

      setOccurrences(occurrenceData);
      setBulletins(bulletinData);
    } catch (error) {
      console.error(error);

      setError("Não foi possível carregar os registros relacionados.");
    }
  }

  useEffect(() => {
    void loadPeople();
  }, [loadPeople]);

  useEffect(() => {
    void loadReferences();
  }, []);

  function openCreateModal() {
    setSelectedPerson(null);
    setPersonModalMode("create");
  }

  function openEditModal(person: Person) {
    setSelectedPerson(person);
    setPersonModalMode("edit");
  }

  function closePersonModal() {
    setPersonModalMode(null);
    setSelectedPerson(null);
  }

  async function handleSavePerson(data: CreatePersonData) {
    if (personModalMode === "edit" && selectedPerson) {
      await updatePerson(selectedPerson._id, data);

      setNotice("Cadastro atualizado com sucesso.");
    } else {
      await createPerson(data);

      setNotice("Pessoa cadastrada com sucesso.");
    }

    await loadPeople();
  }

  async function openDetails(person: Person) {
    setSelectedPerson(person);
    setLinks([]);
    setDetailsOpen(true);
    setError("");

    try {
      const data = await getPersonLinks(person._id);

      setLinks(data);
    } catch (error) {
      console.error(error);

      setError("Não foi possível carregar os vínculos.");
    }
  }

  function closeDetails() {
    setDetailsOpen(false);
    setSelectedPerson(null);
    setLinks([]);
  }

  async function handleStatusChange(person: Person, newStatus: PersonStatus) {
    if (!isManager || person.status === newStatus) {
      return;
    }

    const confirmed = window.confirm(
      `Deseja alterar a situação de ${person.fullName} para ${newStatus}?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      await updatePersonStatus(person._id, newStatus);

      setNotice("Situação atualizada com sucesso.");

      await loadPeople();
    } catch (error) {
      console.error(error);

      setError("Não foi possível alterar a situação.");
    }
  }

  async function handleCreateLink(data: CreatePersonLinkData) {
    if (!selectedPerson) {
      return;
    }

    await createPersonLink(selectedPerson._id, data);

    const updatedLinks = await getPersonLinks(selectedPerson._id);

    setLinks(updatedLinks);

    setNotice("Relacionamento cadastrado com sucesso.");
  }

  async function handleDeleteLink(linkId: string) {
    if (!selectedPerson) {
      return;
    }

    await deletePersonLink(selectedPerson._id, linkId);

    const updatedLinks = await getPersonLinks(selectedPerson._id);

    setLinks(updatedLinks);

    setNotice("Relacionamento removido.");
  }

  const activeCount = people.filter(
    (person) => person.status === "ATIVO",
  ).length;

  const inactiveCount = people.filter(
    (person) => person.status === "INATIVO",
  ).length;

  const archivedCount = people.filter(
    (person) => person.status === "ARQUIVADO",
  ).length;

  return (
    <section className="people-page">
      <div className="page-header">
        <div>
          <h2>Pessoas</h2>

          <p>Cadastro e gerenciamento de pessoas em registros simulados.</p>
        </div>

        {canCreate && <button onClick={openCreateModal}>+ Nova pessoa</button>}
      </div>

      <div className="people-summary">
        <div className="people-summary-card">
          <span>Total encontrado</span>
          <strong>{people.length}</strong>
        </div>

        <div className="people-summary-card">
          <span>Ativos</span>
          <strong>{activeCount}</strong>
        </div>

        <div className="people-summary-card">
          <span>Inativos</span>
          <strong>{inactiveCount}</strong>
        </div>

        <div className="people-summary-card">
          <span>Arquivados</span>
          <strong>{archivedCount}</strong>
        </div>
      </div>

      <div className="users-filters people-filters">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Buscar nome ou identificador..."
        />

        <select
          value={status}
          onChange={(event) =>
            setStatus(event.target.value as PersonStatus | "")
          }
        >
          <option value="">Todas as situações</option>

          {statuses.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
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
        <div className="people-notice">
          {notice}

          <button type="button" onClick={() => setNotice("")}>
            ×
          </button>
        </div>
      )}

      {loading ? (
        <div className="loading-box">Carregando pessoas...</div>
      ) : (
        <div className="users-table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>Identificador</th>
                <th>Nome</th>
                <th>Nome alternativo</th>
                <th>Situação</th>
                <th>Responsável</th>
                <th>Cadastro</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {people.length === 0 ? (
                <tr>
                  <td colSpan={7}>Nenhuma pessoa encontrada.</td>
                </tr>
              ) : (
                people.map((person) => (
                  <tr key={person._id}>
                    <td>
                      <strong className="person-reference-table">
                        {person.referenceCode}
                      </strong>
                    </td>

                    <td>
                      <strong>{person.fullName}</strong>
                    </td>

                    <td>{person.alias || "-"}</td>

                    <td>
                      {isManager ? (
                        <select
                          className="person-status-select"
                          value={person.status}
                          onChange={(event) =>
                            void handleStatusChange(
                              person,
                              event.target.value as PersonStatus,
                            )
                          }
                        >
                          {statuses.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span
                          className={`person-status ${statusClass(
                            person.status,
                          )}`}
                        >
                          {person.status}
                        </span>
                      )}
                    </td>

                    <td>{person.createdBy?.name ?? "-"}</td>

                    <td>
                      {new Date(person.createdAt).toLocaleDateString("pt-BR")}
                    </td>

                    <td>
                      <div className="user-actions">
                        <button onClick={() => void openDetails(person)}>
                          Ver detalhes
                        </button>

                        {isManager && person.status !== "ARQUIVADO" && (
                          <button onClick={() => openEditModal(person)}>
                            Editar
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

      {personModalMode && (
        <PersonModal
          mode={personModalMode}
          person={selectedPerson}
          onClose={closePersonModal}
          onSave={handleSavePerson}
        />
      )}

      {detailsOpen && selectedPerson && (
        <PersonDetailsModal
          person={selectedPerson}
          links={links}
          occurrences={occurrences}
          bulletins={bulletins}
          canManageLinks={canManageLinks}
          canRemoveLinks={isManager}
          onClose={closeDetails}
          onCreateLink={handleCreateLink}
          onDeleteLink={handleDeleteLink}
        />
      )}
    </section>
  );
}
