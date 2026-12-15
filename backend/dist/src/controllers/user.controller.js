import { createUser, deleteUser, getUserById, getUsers, getUsersByRole, updateUser, updateUserStatus, } from "../services/user.service.js";
import { 
// 2xx
ok, created, 
// 4xx
badRequest, } from "../utils/http.response.js";
export async function listUsers(req, res) {
    const { search, role, active } = req.query;
    const users = await getUsers({
        search: typeof search === "string" ? search : undefined,
        role: typeof role === "string" ? role : undefined,
        active: active === "true" ? true : active === "false" ? false : undefined,
    });
    res.status(200).json({
        success: true,
        data: users,
    });
}
export async function getUser(req, res) {
    const user = await getUserById(req.params.id);
    ok(res, user);
}
export async function create(req, res) {
    const user = await createUser(req.body);
    created(res, user);
}
export async function update(req, res) {
    const user = await updateUser(req.params.id, req.body);
    ok(res, user);
}
export async function updateStatus(req, res) {
    const { active } = req.body;
    if (typeof active !== "boolean") {
        badRequest(res);
        return;
    }
    const user = await updateUserStatus(req.params.id, active);
    ok(res, user);
}
export async function remove(req, res) {
    const user = await deleteUser(req.params.id, req.user?.userId);
    ok(res, user);
}
export async function listByRole(req, res) {
    const users = await getUsersByRole(req.params.role);
    ok(res, users);
}
