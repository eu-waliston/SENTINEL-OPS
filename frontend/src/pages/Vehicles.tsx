import { useEffect, useState } from "react";

import { useAuth } from "../contexts/AuthContext";

import type {
  Vehicle,
  VehicleCategory,
  VehicleStatus,
  VehicleType,
  CreateVehicleData,
} from "../types/vehicle";

import {
  deleteVehicle,
  getVehicles,
  updateVehicle,
  createVehicle,
  updateVehicleStatus,
} from "../services/vehicle.service";

import VehicleModal from "../components/VehicleModal";

const statuses: VehicleStatus[] = [
  "REGULAR",
  "PENDENTE",
  "RESTRITO",
  "LOCALIZADO",
  "INATIVO",
];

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

export default function Vehicles() {
  const { user } = useAuth();

  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<VehicleStatus | "">("");
  const [category, setCategory] = useState<VehicleCategory | "">("");
  const [type, setType] = useState<VehicleType | "">("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingVehicle, setEditingVehicle] =
    useState<Vehicle | null>(null);

  function openCreateModal() {
    setEditingVehicle(null);
    setShowModal(true);
  }

  function openEditModal(vehicle: Vehicle) {
    setEditingVehicle(vehicle);
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditingVehicle(null);
  }

  async function handleSaveVehicle(data: CreateVehicleData) {
    try {
      setError("");

      if (editingVehicle) {
        await updateVehicle(editingVehicle._id, data);
      } else {
        await createVehicle(data);
      }

      closeModal();
      await loadVehicles();
    } catch (error) {
      console.error(error);

      setError(
        editingVehicle
          ? "Não foi possível atualizar o veículo."
          : "Não foi possível cadastrar o veículo."
      );
    }
  }

  async function loadVehicles() {
    try {
      setLoading(true);
      setError("");

      const data = await getVehicles({
        search: search || undefined,
        status: status || undefined,
        category: category || undefined,
        type: type || undefined,
      });

      setVehicles(data);
    } catch (error) {
      console.error(error);

      setError(
        "Não foi possível carregar os veículos."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadVehicles();
  }, [search, status, category, type]);

  async function handleStatus(vehicle: Vehicle) {
    const newStatus =
      vehicle.status === "REGULAR"
        ? "INATIVO"
        : "REGULAR";

    try {
      setError("");

      await updateVehicleStatus(
        vehicle._id,
        newStatus
      );

      await loadVehicles();
    } catch (error) {
      console.error(error);

      setError(
        "Não foi possível alterar o status."
      );
    }
  }

  async function handleDelete(vehicle: Vehicle) {
    if (user?.role !== "ADMIN") {
      return;
    }

    const confirmed = window.confirm(
      `Deseja realmente excluir o veículo ${vehicle.plate}?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await deleteVehicle(vehicle._id);

      await loadVehicles();
    } catch (error) {
      console.error(error);

      setError(
        "Não foi possível excluir o veículo."
      );
    }
  }

  const canManageVehicles =
    user?.role === "ADMIN" ||
    user?.role === "GESTOR";

  return (
    <>
      {showModal && (
        <VehicleModal
          vehicle={editingVehicle}
          onClose={closeModal}
          onSave={handleSaveVehicle}
        />
      )}

      <section className="vehicles-page">
        <div className="page-header">
          <div>
            <h2>Veículos</h2>

            <p>
              Consulta e gerenciamento de
              veículos simulados.
            </p>
          </div>

          {canManageVehicles && (
            <button onClick={openCreateModal}>
              + Novo veículo
            </button>
          )}
        </div>

        <div className="users-filters">
          <input
            type="text"
            placeholder="Buscar placa, RENAVAM, modelo ou proprietário..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

          <select
            value={status}
            onChange={(event) =>
              setStatus(
                event.target.value as
                  | VehicleStatus
                  | ""
              )
            }
          >
            <option value="">
              Todas as situações
            </option>

            {statuses.map((item) => (
              <option
                key={item}
                value={item}
              >
                {item}
              </option>
            ))}
          </select>

          <select
            value={category}
            onChange={(event) =>
              setCategory(
                event.target.value as
                  | VehicleCategory
                  | ""
              )
            }
          >
            <option value="">
              Todas as categorias
            </option>

            {categories.map((item) => (
              <option
                key={item}
                value={item}
              >
                {item}
              </option>
            ))}
          </select>

          <select
            value={type}
            onChange={(event) =>
              setType(
                event.target.value as
                  | VehicleType
                  | ""
              )
            }
          >
            <option value="">
              Todos os tipos
            </option>

            {types.map((item) => (
              <option
                key={item}
                value={item}
              >
                {item}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <div className="login-error">
            {error}
          </div>
        )}

        {loading ? (
          <div className="loading-box">
            Carregando veículos...
          </div>
        ) : (
          <div className="users-table-container">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Placa</th>
                  <th>Veículo</th>
                  <th>Ano</th>
                  <th>Cor</th>
                  <th>Tipo</th>
                  <th>Situação</th>
                  <th>Proprietário</th>

                  {canManageVehicles && (
                    <th>Ações</th>
                  )}
                </tr>
              </thead>

              <tbody>
                {vehicles.length === 0 ? (
                  <tr>
                    <td
                      colSpan={
                        canManageVehicles
                          ? 8
                          : 7
                      }
                    >
                      Nenhum veículo encontrado.
                    </td>
                  </tr>
                ) : (
                  vehicles.map((vehicle) => (
                    <tr
                      key={vehicle._id}
                    >
                      <td>
                        <strong>
                          {vehicle.plate}
                        </strong>
                      </td>

                      <td>
                        {vehicle.brand}{" "}
                        {vehicle.vehicleModel}
                      </td>

                      <td>
                        {vehicle.year}
                      </td>

                      <td>
                        {vehicle.color}
                      </td>

                      <td>
                        {vehicle.type}
                      </td>

                      <td>
                        <span
                          className={
                            vehicle.status ===
                            "REGULAR"
                              ? "status-active"
                              : "status-inactive"
                          }
                        >
                          {vehicle.status}
                        </span>
                      </td>

                      <td>
                        {vehicle.ownerName}
                      </td>

                      {canManageVehicles && (
                        <td>
                          <div className="user-actions">
                            <button
                              onClick={() =>
                                openEditModal(
                                  vehicle
                                )
                              }
                            >
                              Editar
                            </button>

                            <button
                              onClick={() =>
                                handleStatus(
                                  vehicle
                                )
                              }
                            >
                              {vehicle.status ===
                              "REGULAR"
                                ? "Inativar"
                                : "Regularizar"}
                            </button>

                            {user?.role ===
                              "ADMIN" && (
                              <button
                                className="danger-button"
                                onClick={() =>
                                  handleDelete(
                                    vehicle
                                  )
                                }
                              >
                                Excluir
                              </button>
                            )}
                          </div>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}