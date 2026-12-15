import { loginUser, registerUser, refreshAccessToken } from "../services/auth.service.js";
import { 
// 2xx
ok, created, 
// 4xx
badRequest } from "../utils/http.response.js";
export async function register(req, res) {
    const user = await registerUser(req.body);
    created(res, user);
}
export async function login(req, res) {
    const { email, password } = req.body;
    const result = await loginUser(email, password);
    ok(res, result);
}
export async function refresh(req, res) {
    const { refreshToken } = req.body;
    if (!refreshToken) {
        badRequest(res);
        return;
    }
    const result = await refreshAccessToken(refreshToken);
    ok(res, result);
}
