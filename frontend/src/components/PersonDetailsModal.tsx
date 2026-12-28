import {
  useState,
  type FormEvent
} from "react";

import type {
  Person,
  PersonLink,
  PersonTargetType,
  PersonRelationship,
  CreatePersonLinkData
} from "../types/person";

import type { Occurrence } from "../types/occurrence";
import type { Bulletin } from "../types/bo";

interface PersonDetailsModalProps {
  person: Person;
  links: PersonLink[];
  occurrences: Occurrence[];
  bulletins: Bulletin[];

  canManageLinks: boolean;
  canRemoveLinks: boolean;

  onClose: () => void;

  onCreateLink: (
    data: CreatePersonLinkData
  ) => Promise<void>;

  onDeleteLink: (
    linkId: string
  ) => Promise<void>;
}

const relationships: PersonRelationship[] = [
  "COMUNICANTE",
  "VITIMA",
  "TESTEMUNHA",
  "ENVOLVIDO",
  "RESPONSAVEL",
  "OUTRO"
];

export default function PersonDetailsModal({
  person,
  links,
  occurrences,
  bulletins,
  canManageLinks,
  canRemoveLinks,
  onClose,
  onCreateLink,
  onDeleteLink
}: PersonDetailsModalProps) {
  const [targetType, setTargetType] =
    useState<PersonTargetType>("OCCURRENCE");

  const [target, setTarget] =
    useState("");

  const [relationship, setRelationship] =
    useState<PersonRelationship>("ENVOLVIDO");

  const [description, setDescription] =
    useState("");

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState("");

  const [removingId, setRemovingId] =
    useState("");

  async function handleSubmit(
    event: FormEvent
  ) {
    event.preventDefault();

    setError("");

    if (!target) {
      setError("Selecione um registro relacionado.");
      return;
    }

    try {
      setSaving(true);

      await onCreateLink({
        targetType,
        target,
        relationship,
        description: description.trim() || undefined
      });

      setTarget("");
      setDescription("");
      setRelationship("ENVOLVIDO");
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "Não foi possível criar o vínculo."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleRemove(linkId: string) {
    const confirmed = window.confirm(
      "Deseja remover este vínculo?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setRemovingId(linkId);

      await onDeleteLink(linkId);
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "Não foi possível remover o vínculo."
      );
    } finally {
      setRemovingId("");
    }
  }

  function getTargetLabel(link: PersonLink) {
    if (!link.target) {
      return "Registro não disponível";
    }

    if (link.targetType === "OCCURRENCE") {
      return link.target.title ?? "Ocorrência";
    }

    return [
      link.target.protocolNumber,
      link.target.title
    ].filter(Boolean).join(" · ");
  }

  function getTargetTypeLabel(
    type: PersonTargetType
  ) {
    return type === "OCCURRENCE"
      ? "Ocorrência"
      : "Boletim de ocorrência";
  }

  const isActive = person.status === "ATIVO";

  return (
    <div
      className="modal-overlay"
      onMouseDown={(event) => {
        if (
          event.target === event.currentTarget
        ) {
          onClose();
        }
      }}
    >
      <div className="modal-card person-details-modal">
        <div className="modal-header">
          <div>
            <h3>{person.fullName}</h3>

            <p>
              {person.referenceCode}
            </p>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="person-profile-info">
          <div>
            <span>Situação</span>
            <strong>{person.status}</strong>
          </div>

          <div>
            <span>Nome alternativo</span>
            <strong>{person.alias || "-"}</strong>
          </div>

          <div>
            <span>Cadastro criado em</span>
            <strong>
              {new Date(
                person.createdAt
              ).toLocaleDateString("pt-BR")}
            </strong>
          </div>

          <div>
            <span>Responsável pelo cadastro</span>
            <strong>
              {person.createdBy?.name ?? "-"}
            </strong>
          </div>
        </div>

        {person.notes && (
          <div className="person-notes">
            <span>Observações</span>
            <p>{person.notes}</p>
          </div>
        )}

        <div className="person-links-section">
          <div className="person-section-header">
            <h4>Registros relacionados</h4>

            <span>{links.length} vínculo(s)</span>
          </div>

          {links.length === 0 ? (
            <div className="person-empty-links">
              Nenhum vínculo cadastrado.
            </div>
          ) : (
            <div className="person-link-list">
              {links.map((link) => (
                <div
                  key={link._id}
                  className="person-link-item"
                >
                  <div>
                    <strong>
                      {getTargetLabel(link)}
                    </strong>

                    <span>
                      {getTargetTypeLabel(
                        link.targetType
                      )}{" "}
                      · {link.relationship}
                    </span>

                    {link.description && (
                      <p>{link.description}</p>
                    )}

                    <small>
                      Vinculado por{" "}
                      {link.createdBy?.name ?? "-"}
                      {" · "}
                      {new Date(
                        link.createdAt
                      ).toLocaleDateString("pt-BR")}
                    </small>
                  </div>

                  {canRemoveLinks && (
                    <button
                      type="button"
                      className="danger-button"
                      disabled={
                        removingId === link._id
                      }
                      onClick={() =>
                        handleRemove(link._id)
                      }
                    >
                      {removingId === link._id
                        ? "Removendo..."
                        : "Remover"}
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {canManageLinks && isActive && (
          <div className="person-add-link">
            <h4>Adicionar relacionamento</h4>

            {error && (
              <div className="login-error">
                {error}
              </div>
            )}

            <form
              className="vehicle-form"
              onSubmit={handleSubmit}
            >
              <div className="form-grid">
                <label>
                  Tipo de registro
                  <select
                    value={targetType}
                    onChange={(event) => {
                      setTargetType(
                        event.target.value as PersonTargetType
                      );

                      setTarget("");
                    }}
                  >
                    <option value="OCCURRENCE">
                      Ocorrência
                    </option>

                    <option value="BULLETIN">
                      Boletim
                    </option>
                  </select>
                </label>

                <label>
                  Tipo de vínculo
                  <select
                    value={relationship}
                    onChange={(event) =>
                      setRelationship(
                        event.target.value as PersonRelationship
                      )
                    }
                  >
                    {relationships.map((item) => (
                      <option
                        key={item}
                        value={item}
                      >
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="full-width">
                  Registro relacionado
                  <select
                    value={target}
                    onChange={(event) =>
                      setTarget(event.target.value)
                    }
                  >
                    <option value="">
                      Selecione um registro
                    </option>

                    {targetType === "OCCURRENCE"
                      ? occurrences.map((item) => (
                          <option
                            key={item._id}
                            value={item._id}
                          >
                            {item.title} · {item.type}
                          </option>
                        ))
                      : bulletins.map((item) => (
                          <option
                            key={item._id}
                            value={item._id}
                          >
                            {item.protocolNumber} · {item.title}
                          </option>
                        ))}
                  </select>
                </label>

                <label className="full-width">
                  Observação do vínculo
                  <textarea
                    value={description}
                    onChange={(event) =>
                      setDescription(
                        event.target.value
                      )
                    }
                    rows={3}
                    maxLength={500}
                    placeholder="Observação contextual fictícia..."
                  />
                </label>
              </div>

              <div className="modal-actions">
                <button
                  type="submit"
                  disabled={saving || !target}
                >
                  {saving
                    ? "Vinculando..."
                    : "Adicionar vínculo"}
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="modal-actions">
          <button
            type="button"
            onClick={onClose}
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}