import { 
// 5xx
serverError } from "../utils/http.response.js";
export function errorMiddleware(error, _req, res, next) {
    console.log(error);
    serverError(res);
}
