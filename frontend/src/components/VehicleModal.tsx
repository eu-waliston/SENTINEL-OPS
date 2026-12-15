import {
  type FormEvent,
  useEffect,
  useState,
} from "react";

import type {
  Vehicle,
  VehicleCategory,
  VehicleStatus,
  VehicleType,
  CreateVehicleData,
} from "../types/vehicle";

import Modal from "./Modal";

interface VehicleModalProps {
  vehicle?: Vehicle | null;
  onClose: () => void;
  onSave: (data: CreateVehicleData) => Promise<void>;
}

const categories: VehicleCategory[] = [
  "PARTICULAR",
  "OFICIAL",
  "COMERCIAL",
  "SERVICO",
];

const types: VehicleType[] = [
  "CARRO",
  "MOTO",
  "CAMINHAO",
  "ONIBUS",
  "UTILITARIO",
  "OUTRO",
];

const statuses: VehicleStatus[] = [
  "REGULAR",
  "PENDENTE",
  "RESTRITO",
  "LOCALIZADO",
  "INATIVO",
];

export default function VehicleModal({
  vehicle,
  onClose,
  onSave,
}: VehicleModalProps) {
  const editing = Boolean(vehicle);

  const [form, setForm] = useState<CreateVehicleData>({
    plate: "",
    renavam: "",
    brand: "",
    vehicleModel: "",
    year: new Date().getFullYear(),
    color: "",
    category: "PARTICULAR",
    type: "CARRO",
    status: "REGULAR",
    ownerName: "",
    ownerDocumentNumber: "",
    notes: "",
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!vehicle) return;

    setForm({
      plate: vehicle.plate,
      renavam: vehicle.renavam,
      brand: vehicle.brand,
      vehicleModel: vehicle.vehicleModel,
      year: vehicle.year,
      color: vehicle.color,
      category: vehicle.category,
      type: vehicle.type,
      status: vehicle.status,
      ownerName: vehicle.ownerName,
      ownerDocumentNumber: vehicle.ownerDocumentNumber ?? "",
      notes: vehicle.notes ?? "",
    });
  }, [vehicle]);

  function handleChange(
    field: keyof CreateVehicleData,
    value: string | number,
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (
      !form.plate.trim() ||
      !form.renavam.trim() ||
      !form.brand.trim() ||
      !form.vehicleModel.trim() ||
      !form.color.trim() ||
      !form.ownerName.trim()
    ) {
      setError("Preencha todos os campos obrigatórios.");
      return;
    }

    if (form.year < 1900 || form.year > 2100) {
      setError("Informe um ano válido.");
      return;
    }

    try {
      setSaving(true);

      await onSave({
        ...form,
        plate: form.plate.trim().toUpperCase(),
        renavam: form.renavam.trim(),
        brand: form.brand.trim(),
        vehicleModel: form.vehicleModel.trim(),
        color: form.color.trim(),
        ownerName: form.ownerName.trim(),
        ownerDocumentNumber: form.ownerDocumentNumber?.trim(),
        notes: form.notes?.trim(),
      });

      onClose();
    } catch (submitError) {
      console.error("Erro ao salvar veículo:", submitError);
      setError("Não foi possível salvar o veículo. Verifique os dados e tente novamente.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      title={editing ? "Editar veículo" : "Cadastrar veículo"}
      description="Dados exclusivamente fictícios para o sistema."
      onClose={onClose}
      size="lg"
    >
      <form className="modal-form" onSubmit={handleSubmit}>
        {error && (
          <div className="login-error" role="alert">
            {error}
          </div>
        )}

        <div className="form-grid">
          <label>
            Placa *
            <input
              value={form.plate}
              onChange={(event) => handleChange("plate", event.target.value)}
              placeholder="ABC1D23"
              maxLength={8}
              required
            />
          </label>

          <label>
            RENAVAM *
            <input
              value={form.renavam}
              onChange={(event) => handleChange("renavam", event.target.value)}
              placeholder="12345678901"
              required
            />
          </label>

          <label>
            Marca *
            <input
              value={form.brand}
              onChange={(event) => handleChange("brand", event.target.value)}
              placeholder="Toyota"
              required
            />
          </label>

          <label>
            Modelo *
            <input
              value={form.vehicleModel}
              onChange={(event) => handleChange("vehicleModel", event.target.value)}
              placeholder="Corolla"
              required
            />
          </label>

          <label>
            Ano *
            <input
              type="number"
              value={form.year}
              onChange={(event) => handleChange("year", Number(event.target.value))}
              min={1900}
              max={2100}
              required
            />
          </label>

          <label>
            Cor *
            <input
              value={form.color}
              onChange={(event) => handleChange("color", event.target.value)}
              placeholder="Prata"
              required
            />
          </label>

          <label>
            Categoria *
            <select
              value={form.category}
              onChange={(event) =>
                handleChange("category", event.target.value as VehicleCategory)
              }
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          <label>
            Tipo *
            <select
              value={form.type}
              onChange={(event) =>
                handleChange("type", event.target.value as VehicleType)
              }
            >
              {types.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>

          <label>
            Situação
            <select
              value={form.status}
              onChange={(event) =>
                handleChange("status", event.target.value as VehicleStatus)
              }
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>

          <label>
            Proprietário *
            <input
              value={form.ownerName}
              onChange={(event) => handleChange("ownerName", event.target.value)}
              placeholder="Nome fictício"
              required
            />
          </label>

          <label>
            Documento
            <input
              value={form.ownerDocumentNumber}
              onChange={(event) =>
                handleChange("ownerDocumentNumber", event.target.value)
              }
              placeholder="00000000000"
            />
          </label>

          <label className="full-width">
            Observações
            <textarea
              value={form.notes}
              onChange={(event) => handleChange("notes", event.target.value)}
              placeholder="Observações do veículo..."
              maxLength={500}
              rows={4}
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
                : "Cadastrar veículo"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
