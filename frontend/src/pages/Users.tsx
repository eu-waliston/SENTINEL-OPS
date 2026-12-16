import {
  useEffect,
  useState,
  type FormEvent
} from "react";

import type {
  User,
  UserRole
} from "../types/user";

import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
  updateUserStatus
} from "../services/user.service";

import { useAuth } from "../contexts/AuthContext";
import Modal from "../components/Modal";

const roles: UserRole[] = [
  "ADMIN",
  "GESTOR",
  "AGENTE",
  "AUDITOR"
];

export default function Users() {
  const { user: currentUser } = useAuth();

  const [users, setUsers] =
    useState<User[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [role, setRole] =
    useState<UserRole | "">("");

  const [active, setActive] =
    useState<boolean | "">("");

  const [showModal, setShowModal] =
    useState(false);

  const [editingUser, setEditingUser] =
    useState<User | null>(null);

  async function loadUsers() {
    try {
      setLoading(true);
      setError("");

      const data = await getUsers({
        search: search || undefined,
        role: role || undefined,
        active
      });

      setUsers(data);
    } catch (error) {
      console.error(error);

      setError(
        "Não foi possível carregar os usuários."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, [search, role, active]);

  function openCreateModal() {
    setEditingUser(null);
    setShowModal(true);
  }

  function openEditModal(user: User) {
    setEditingUser(user);
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditingUser(null);
  }

  async function handleStatus(
    user: User
  ) {
    try {
      await updateUserStatus(
        user._id,
        !user.active
      );

      await loadUsers();
    } catch (error) {
      console.error(error);

      setError(
        "Não foi possível alterar o status."
      );
    }
  }

  async function handleDelete(
    user: User
  ) {
    if (
      user._id === currentUser?.id
    ) {
      alert(
        "Você não pode excluir o próprio usuário."
      );

      return;
    }

    const confirmed = window.confirm(
      `Deseja realmente excluir ${user.name}?`
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteUser(user._id);

      await loadUsers();
    } catch (error) {
      console.error(error);

      setError(
        "Não foi possível excluir o usuário."
      );
    }
  }

  async function handleSave(
    data: {
      name: string;
      email: string;
      password?: string;
      role: UserRole;
    }
  ) {
    if (editingUser) {
      await updateUser(editingUser._id, {
        name: data.name,
        email: data.email,
        role: data.role
      });
    } else {
      await createUser({
        name: data.name,
        email: data.email,
        password: data.password || "",
        role: data.role
      });
    }

    await loadUsers();
  }

  return (
    <section className="users-page">
      <div className="page-header">
        <div>
          <h2>
            Usuários e Agentes
          </h2>

          <p>
            Gerenciamento de acesso e perfis.
          </p>
        </div>

        {currentUser?.role === "ADMIN" && (
          <button
            onClick={openCreateModal}
          >
            + Novo usuário
          </button>
        )}
      </div>

      <div className="users-filters">
        <input
          type="text"
          placeholder="Buscar por nome ou e-mail..."
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
        />

        <select
          value={role}
          onChange={(event) =>
            setRole(
              event.target.value as
                | UserRole
                | ""
            )
          }
        >
          <option value="">
            Todos os perfis
          </option>

          {roles.map((item) => (
            <option
              key={item}
              value={item}
            >
              {item}
            </option>
          ))}
        </select>

        <select
          value={
            active === ""
              ? ""
              : active
                ? "true"
                : "false"
          }
          onChange={(event) => {
            const value =
              event.target.value;

            if (value === "") {
              setActive("");
            } else {
              setActive(value === "true");
            }
          }}
        >
          <option value="">
            Todos os status
          </option>

          <option value="true">
            Ativos
          </option>

          <option value="false">
            Inativos
          </option>
        </select>
      </div>

      {error && (
        <div className="login-error">
          {error}
        </div>
      )}

      {loading ? (
        <div className="loading-box">
          Carregando usuários...
        </div>
      ) : (
        <div className="users-table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>Nome</th>
                <th>E-mail</th>
                <th>Perfil</th>
                <th>Status</th>
                <th>Cadastro</th>
                {currentUser?.role ===
                  "ADMIN" && (
                  <th>Ações</th>
                )}
              </tr>
            </thead>

            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td
                    colSpan={
                      currentUser?.role ===
                      "ADMIN"
                        ? 6
                        : 5
                    }
                  >
                    Nenhum usuário encontrado.
                  </td>
                </tr>
              ) : (
                users.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <strong>
                        {item.name}
                      </strong>
                    </td>

                    <td>
                      {item.email}
                    </td>

                    <td>
                      <span className="role-badge">
                        {item.role}
                      </span>
                    </td>

                    <td>
                      <span
                        className={
                          item.active
                            ? "status-active"
                            : "status-inactive"
                        }
                      >
                        {item.active
                          ? "Ativo"
                          : "Inativo"}
                      </span>
                    </td>

                    <td>
                      {new Date(
                        item.createdAt
                      ).toLocaleDateString(
                        "pt-BR"
                      )}
                    </td>

                    {currentUser?.role ===
                      "ADMIN" && (
                      <td>
                        <div className="user-actions">
                          <button
                            onClick={() =>
                              openEditModal(
                                item
                              )
                            }
                          >
                            Editar
                          </button>

                          <button
                            onClick={() =>
                              handleStatus(
                                item
                              )
                            }
                          >
                            {item.active
                              ? "Desativar"
                              : "Ativar"}
                          </button>

                          {item._id !==
                            currentUser.id && (
                            <button
                              className="danger-button"
                              onClick={() =>
                                handleDelete(
                                  item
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

      {showModal && (
        <UserModal
          user={editingUser}
          onClose={closeModal}
          onSave={handleSave}
        />
      )}
    </section>
  );
}

interface UserModalProps {
  user: User | null;
  onClose: () => void;
  onSave: (data: {
    name: string;
    email: string;
    password?: string;
    role: UserRole;
  }) => Promise<void>;
}

function UserModal({
  user,
  onClose,
  onSave
}: UserModalProps) {
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>(user?.role || "AGENTE");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    try {
      setSaving(true);

      await onSave({
        name: name.trim(),
        email: email.trim(),
        password,
        role
      });

      onClose();
    } catch (submitError) {
      console.error("Erro ao salvar usuário:", submitError);
      setError("Não foi possível salvar o usuário. Verifique os dados e tente novamente.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      title={user ? "Editar usuário" : "Novo usuário"}
      description={
        user
          ? "Atualize os dados da conta."
          : "Cadastre um novo usuário."
      }
      onClose={onClose}
      size="sm"
    >
      <form
        className="modal-form modal-form--stacked"
        onSubmit={handleSubmit}
      >
        {error && (
          <div className="login-error" role="alert">
            {error}
          </div>
        )}

        <div className="form-group">
          <label htmlFor="user-name">Nome</label>
          <input
            id="user-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            minLength={3}
            autoComplete="name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="user-email">E-mail</label>
          <input
            id="user-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            autoComplete="email"
          />
        </div>

        {!user && (
          <div className="form-group">
            <label htmlFor="user-password">Senha</label>
            <input
              id="user-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={8}
              autoComplete="new-password"
            />
          </div>
        )}

        <div className="form-group">
          <label htmlFor="user-role">Perfil</label>
          <select
            id="user-role"
            value={role}
            onChange={(event) => setRole(event.target.value as UserRole)}
          >
            {roles.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="modal-actions">
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
          >
            Cancelar
          </button>

          <button type="submit" disabled={saving}>
            {saving
              ? "Salvando..."
              : user
                ? "Salvar alterações"
                : "Salvar usuário"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
