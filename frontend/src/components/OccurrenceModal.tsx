import {
  type FormEvent,
  useEffect,
  useState
} from "react";

import type {
  CreateOccurrenceData,
  Occurrence,
  OccurrencePriority,
  OccurrenceStatus,
  OccurrenceType
} from "../types/occurrence";

import type { Vehicle } from "../types/vehicle";

interface OccurrenceModalProps {
  occurrence?: Occurrence | null;
  vehicles: Vehicle[];
  onClose: () => void;
  onSave: (
    data: CreateOccurrenceData
  ) => Promise<void>;
}

const types: OccurrenceType[] = [
  "ABORDAGEM",
  "ACIDENTE",
  "FURTO",
  "ROUBO",
  "DANO",
  "PERTURBACAO",
  "DESAPARECIMENTO",
  "OUTRA"
];

const priorities: OccurrencePriority[] = [
  "BAIXA",
  "MEDIA",
  "ALTA",
  "CRITICA"
];

const statuses: OccurrenceStatus[] = [
  "ABERTA",
  "EM_ANDAMENTO",
  "RESOLVIDA",
  "ARQUIVADA",
  "CANCELADA"
];

function formatDateForInput(
  date: string | Date
) {
  const value = new Date(date);

  const offset =
    value.getTimezoneOffset() * 60000;

  return new Date(
    value.getTime() - offset
  )
    .toISOString()
    .slice(0, 16);
}

export default function OccurrenceModal({
  occurrence,
  vehicles,
  onClose,
  onSave
}: OccurrenceModalProps) {
  const editing = Boolean(occurrence);

  const [form, setForm] =
    useState<CreateOccurrenceData>({
      title: "",
      type: "OUTRA",
      status: "ABERTA",
      priority: "MEDIA",
      description: "",
      dateTime: formatDateForInput(
        new Date()
      ),
      location: "",
      vehicle: ""
    });

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState("");

  useEffect(() => {
    if (!occurrence) {
      return;
    }

    setForm({
      title: occurrence.title,
      type: occurrence.type,
      status: occurrence.status,
      priority: occurrence.priority,
      description:
        occurrence.description,
      dateTime:
        formatDateForInput(
          occurrence.dateTime
        ),
      location:
        occurrence.location ?? "",
      vehicle:
        occurrence.vehicle?._id ?? ""
    });
  }, [occurrence]);

  function handleChange(
    field: keyof CreateOccurrenceData,
    value: string
  ) {
    setForm((current) => ({
      ...current,
      [field]: value
    }));
  }

  async function handleSubmit(
    event: FormEvent
  ) {
    event.preventDefault();

    setError("");

    if (!form.title.trim()) {
      setError(
        "Informe o título da ocorrência."
      );
      return;
    }

    if (!form.description.trim()) {
      setError(
        "Informe a descrição da ocorrência."
      );
      return;
    }

    if (!form.dateTime) {
      setError(
        "Informe a data e hora."
      );
      return;
    }

    try {
      setSaving(true);

      await onSave({
        ...form,
        title: form.title.trim(),
        description:
          form.description.trim(),
        location:
          form.location?.trim() || undefined,
        vehicle:
          form.vehicle || undefined,
        dateTime: new Date(
          form.dateTime
        ).toISOString()
      });

      onClose();
    } catch (error) {
      console.error(error);

      setError(
        "Não foi possível salvar a ocorrência."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className="modal-overlay"
      onMouseDown={(event) => {
        if (
          event.target ===
          event.currentTarget
        ) {
          onClose();
        }
      }}
    >
      <div className="modal-card occurrence-modal">
        <div className="modal-header">
          <div>
            <h3>
              {editing
                ? "Editar ocorrência"
                : "Nova ocorrência"}
            </h3>

            <p>
              Registre uma ocorrência
              utilizando dados fictícios.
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
            <label className="full-width">
              Título *
              <input
                type="text"
                value={form.title}
                onChange={(event) =>
                  handleChange(
                    "title",
                    event.target.value
                  )
                }
                placeholder="Ex.: Abordagem de veículo"
                maxLength={150}
              />
            </label>

            <label>
              Tipo *
              <select
                value={form.type}
                onChange={(event) =>
                  handleChange(
                    "type",
                    event.target.value
                  )
                }
              >
                {types.map((type) => (
                  <option
                    key={type}
                    value={type}
                  >
                    {type}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Prioridade *
              <select
                value={form.priority}
                onChange={(event) =>
                  handleChange(
                    "priority",
                    event.target.value
                  )
                }
              >
                {priorities.map(
                  (priority) => (
                    <option
                      key={priority}
                      value={priority}
                    >
                      {priority}
                    </option>
                  )
                )}
              </select>
            </label>

            <label>
              Status
              <select
                value={form.status}
                onChange={(event) =>
                  handleChange(
                    "status",
                    event.target.value
                  )
                }
              >
                {statuses.map((status) => (
                  <option
                    key={status}
                    value={status}
                  >
                    {status}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Data e hora *
              <input
                type="datetime-local"
                value={form.dateTime}
                onChange={(event) =>
                  handleChange(
                    "dateTime",
                    event.target.value
                  )
                }
              />
            </label>

            <label>
              Veículo
              <select
                value={form.vehicle}
                onChange={(event) =>
                  handleChange(
                    "vehicle",
                    event.target.value
                  )
                }
              >
                <option value="">
                  Nenhum veículo
                </option>

                {vehicles.map(
                  (vehicle) => (
                    <option
                      key={vehicle._id}
                      value={vehicle._id}
                    >
                      {vehicle.plate} •{" "}
                      {vehicle.brand}{" "}
                      {vehicle.model}
                    </option>
                  )
                )}
              </select>
            </label>

            <label className="full-width">
              Local
              
              <input
                type="text"
                value={form.location}
                onChange={(event) =>
                  handleChange(
                    "location",
                    event.target.value
                  )
                }
                placeholder="Ex.: Avenida Central, 450"
                maxLength={200}
              />
            </label>

            <label className="full-width">
              Descrição *
              <textarea
                value={form.description}
                onChange={(event) =>
                  handleChange(
                    "description",
                    event.target.value
                  )
                }
                placeholder="Descreva a ocorrência..."
                rows={6}
                maxLength={2000}
              />
            </label>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={saving}
            >
              {saving
                ? "Salvando..."
                : editing
                  ? "Salvar alterações"
                  : "Cadastrar ocorrência"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}