import { useEffect, useState, type FormEvent } from "react";

import type { Person, CreatePersonData } from "../types/person";

interface PersonModalProps {
  person?: Person | null;
  mode: "create" | "edit";
  onClose: () => void;
  onSave: (data: CreatePersonData) => Promise<void>;
}

export default function PersonModal({
  person,
  mode,
  onClose,
  onSave,
}: PersonModalProps) {
  const [form, setForm] = useState<CreatePersonData>({
    fullName: "",
    alias: "",
    notes: "",
  });

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const editing = mode === "edit";

  useEffect(() => {
    setForm({
      fullName: person?.fullName ?? "",
      alias: person?.alias ?? "",
      notes: person?.notes ?? "",
    });
  }, [person, mode]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    setError("");

    if (form.fullName.trim().length < 3) {
      setError("Informe um nome com pelo menos 3 caracteres.");

      return;
    }

    try {
      setSaving(true);

      await onSave({
        fullName: form.fullName.trim(),
        alias: form.alias?.trim() || undefined,
        notes: form.notes?.trim() || undefined,
      });

      onClose();
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "Não foi possível salvar o cadastro.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className="modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-card person-modal">
        <div className="modal-header">
          <div>
            <h3>{editing ? "Editar pessoa" : "Cadastrar pessoa"}</h3>

            <p>Cadastro demonstrativo com informações fictícias.</p>

            {person && (
              <div className="person-reference">{person.referenceCode}</div>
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
              Nome completo *
              <input
                value={form.fullName}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    fullName: event.target.value,
                  }))
                }
                maxLength={150}
                placeholder="Nome fictício"
                autoFocus
              />
            </label>

            <label className="full-width">
              Nome alternativo
              <input
                value={form.alias}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    alias: event.target.value,
                  }))
                }
                maxLength={100}
                placeholder="Apelido ou nome alternativo fictício"
              />
            </label>

            <label className="full-width">
              Observações
              <textarea
                value={form.notes}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    notes: event.target.value,
                  }))
                }
                maxLength={1000}
                rows={5}
                placeholder="Observações administrativas do cadastro..."
              />
            </label>
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onClose} disabled={saving}>
              Cancelar
            </button>

            <button type="submit" disabled={saving}>
              {saving
                ? "Salvando..."
                : editing
                  ? "Salvar alterações"
                  : "Cadastrar pessoa"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
