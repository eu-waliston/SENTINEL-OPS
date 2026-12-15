// ====================
// 2xx - Success
// ====================
export const ok = (res, data = null, message = "Operação realizada com sucesso") => {
    return res.status(200).json({
        success: true,
        message,
        data
    });
};
export const created = (res, data = null, message = "Recurso criado com sucesso") => {
    return res.status(201).json({
        success: true,
        message,
        data
    });
};
export const noContent = (res) => {
    return res.status(204).send();
};
// ====================
// 4xx - Client Errors
// ====================
export const badRequest = (res, message = "Requisição inválida") => {
    return res.status(400).json({
        success: false,
        message
    });
};
export const unauthorized = (res, message = "Não autorizado") => {
    return res.status(401).json({
        success: false,
        message
    });
};
export const forbidden = (res, message = "Acesso negado") => {
    return res.status(403).json({
        success: false,
        message
    });
};
export const notFound = (res, message = "Recurso não encontrado") => {
    return res.status(404).json({
        success: false,
        message
    });
};
export const methodNotAllowed = (res, message = "Método HTTP não permitido") => {
    return res.status(405).json({
        success: false,
        message
    });
};
export const conflict = (res, message = "Conflito") => {
    return res.status(409).json({
        success: false,
        message
    });
};
export const unprocessableEntity = (res, message = "Dados não puderam ser processados") => {
    return res.status(422).json({
        success: false,
        message
    });
};
export const tooManyRequests = (res, message = "Muitas requisições") => {
    return res.status(429).json({
        success: false,
        message
    });
};
// ====================
// 5xx - Server Errors
// ====================
export const serverError = (res, message = "Erro interno do servidor") => {
    return res.status(500).json({
        success: false,
        message
    });
};
export const notImplemented = (res, message = "Funcionalidade não implementada") => {
    return res.status(501).json({
        success: false,
        message
    });
};
export const badGateway = (res, message = "Resposta inválida de um serviço externo") => {
    return res.status(502).json({
        success: false,
        message
    });
};
export const serviceUnavailable = (res, message = "Serviço temporariamente indisponível") => {
    return res.status(503).json({
        success: false,
        message
    });
};
export const gatewayTimeout = (res, message = "Tempo limite excedido ao aguardar um serviço") => {
    return res.status(504).json({
        success: false,
        message
    });
};
