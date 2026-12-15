import { forbidden } from "../utils/http.response.js";
export function notFoundMiddleware(req, res) {
    forbidden(res);
}
