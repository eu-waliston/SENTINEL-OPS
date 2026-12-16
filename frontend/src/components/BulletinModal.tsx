import { useEffect, useState, type FormEvent } from "react";

import type { Bulletin, CreateBoData } from "../types/bo";

import type { Occurrence, OccurrenceType } from "../types/occurrence";

interface BulletinModalProps {
  bulletin?: Bulletin | null;
  occurrences: Occurrence[];
  mode: "create" | "edit" | "view";
  onClose: () => void;
  onSave?: (data: CreateBoData) => Promise<void>;
}

const natures: OccurrenceType[] = [
  "ABORDAGEM",
  "ACIDENTE",
  "FURTO",
  "ROUBO",
  "DANO",
  "PERTURBACAO",
  "DESAPARECIMENTO",
  "OUTRA",
];

function formatDateForInput(value?: string) {
  const date = value ? new Date(value) : new Date();

  const offset = date.getTimezoneOffset() * 60000;

  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

const emptyForm: CreateBoData = {
  occurrence: "",
  title: "",
  nature: "OUTRA",
  description: "",
  eventDateTime: formatDateForInput(),
  eventLocation: "",
  reporterName: "",
};

export default function BulletinModal({
  bulletin,
  occurrences,
  mode,
  onClose,
  onSave,
}: BulletinModalProps) {
  const readOnly = mode === "view";

  const [form, setForm] = useState<CreateBoData>(emptyForm);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  useEffect(() => {
    if (!bulletin) {
      setForm({
        ...emptyForm,
        eventDateTime: formatDateForInput(),
      });

      return;
    }

    setForm({
      occurrence: bulletin.occurrence?._id ?? "",
      title: bulletin.title,
      nature: bulletin.nature,
      description: bulletin.description,
      eventDateTime: formatDateForInput(bulletin.eventDateTime),
      eventLocation: bulletin.eventLocation,
      reporterName: bulletin.reporterName,
    });
  }, [bulletin, mode]);

  function handleChange(field: keyof CreateBoData, value: string) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    if (readOnly || !onSave) {
      return;
    }

    setError("");

    if (
      !form.occurrence ||
      !form.title.trim() ||
      !form.description.trim() ||
      !form.eventLocation.trim() ||
      !form.reporterName.trim() ||
      !form.eventDateTime
    ) {
      setError("Preencha todos os campos obrigatórios.");

      return;
    }

    const parsedDate = new Date(form.eventDateTime);

    if (Number.isNaN(parsedDate.getTime())) {
      setError("Data do evento inválida.");
      return;
    }

    try {
      setSaving(true);

      await onSave({
        ...form,
        title: form.title.trim(),
        description: form.description.trim(),
        eventLocation: form.eventLocation.trim(),
        reporterName: form.reporterName.trim(),
        eventDateTime: parsedDate.toISOString(),
      });

      onClose();
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "Não foi possível salvar o boletim.",
      );
    } finally {
      setSaving(false);
    }
  }

  const heading = {
    create: "Novo boletim de ocorrência",
    edit: "Editar boletim",
    view: "Detalhes do boletim",
  }[mode];

  return (
    <div
      className="modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-card bulletin-modal">
        <div className="modal-header">
          <div>
            <h3>{heading}</h3>

            <p>Registro administrativo com dados exclusivamente fictícios.</p>

            {bulletin && (
              <div className="bo-protocol">{bulletin.protocolNumber}</div>
            )}
          </div>

          <button type="button" className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        {error && <div className="login-error">{error}</div>}

        <form className="vehicle-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label className="full-width">
              Ocorrência relacionada *
              <select
                value={form.occurrence}
                onChange={(event) =>
                  handleChange("occurrence", event.target.value)
                }
                disabled={readOnly}
              >
                <option value="">Selecione uma ocorrência</option>

                {occurrences.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.title} · {item.type}
                  </option>
                ))}
              </select>
            </label>

            <label className="full-width">
              Título *
              <input
                value={form.title}
                onChange={(event) => handleChange("title", event.target.value)}
                maxLength={150}
                disabled={readOnly}
                placeholder="Título do registro"
              />
            </label>

            <label>
              Natureza *
              <select
                value={form.nature}
                onChange={(event) => handleChange("nature", event.target.value)}
                disabled={readOnly}
              >
                {natures.map((nature) => (
                  <option key={nature} value={nature}>
                    {nature}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Data e hora do evento *
              <input
                type="datetime-local"
                value={form.eventDateTime}
                onChange={(event) =>
                  handleChange("eventDateTime", event.target.value)
                }
                disabled={readOnly}
              />
            </label>

            <label>
              Comunicante fictício *
              <input
                value={form.reporterName}
                onChange={(event) =>
                  handleChange("reporterName", event.target.value)
                }
                maxLength={120}
                disabled={readOnly}
                placeholder="Nome fictício"
              />
            </label>

            <label>
              Local do evento *
              <input
                value={form.eventLocation}
                onChange={(event) =>
                  handleChange("eventLocation", event.target.value)
                }
                maxLength={250}
                disabled={readOnly}
                placeholder="Local simulado"
              />
            </label>

            <label className="full-width">
              Narrativa *
              <textarea
                value={form.description}
                onChange={(event) =>
                  handleChange("description", event.target.value)
                }
                rows={7}
                maxLength={5000}
                disabled={readOnly}
                placeholder="Descreva os fatos fictícios relacionados ao registro..."
              />
            </label>
          </div>

          {bulletin && (
            <div className="bo-readonly-info">
              <span>
                Status: <strong>{bulletin.status}</strong>
              </span>

              <span>
                Criado por: <strong>{bulletin.createdBy?.name ?? "-"}</strong>
              </span>

              <span>
                Criado em:{" "}
                <strong>
                  {new Date(bulletin.createdAt).toLocaleString("pt-BR")}
                </strong>
              </span>
            </div>
          )}

          <div className="modal-actions">
            <button type="button" onClick={onClose} disabled={saving}>
              {readOnly ? "Fechar" : "Cancelar"}
            </button>

            {!readOnly && (
              <button type="submit" disabled={saving}>
                {saving
                  ? "Salvando..."
                  : mode === "edit"
                    ? "Salvar alterações"
                    : "Criar rascunho"}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
