import { createBulletin, deleteBulletin, getBulletinById, getBulletins, updateBulletin, updateBulletinStatus, } from "../services/bo.service.js";
const validStatuses = [
    "RASCUNHO",
    "REGISTRADO",
    "EM_ANALISE",
    "CONCLUIDO",
    "CANCELADO",
];
const validNatures = [
    "ABORDAGEM",
    "ACIDENTE",
    "FURTO",
    "ROUBO",
    "DANO",
    "PERTURBACAO",
    "DESAPARECIMENTO",
    "OUTRA",
];
function queryValue(value) {
    return typeof value === "string" ? value : undefined;
}
function pickBody(body, fields) {
    const result = {};
    for (const field of fields) {
        if (body[field] !== undefined) {
            result[field] = body[field];
        }
    }
    return result;
}
const editableFields = [
    "occurrence",
    "title",
    "nature",
    "description",
    "eventDateTime",
    "eventLocation",
    "reporterName",
    "reviewNotes",
];
export async function listBulletins(req, res) {
    try {
        const status = queryValue(req.query.status);
        const nature = queryValue(req.query.nature);
        if (status && !validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Status inválido.",
            });
        }
        if (nature &&
            !validNatures.includes(nature)) {
            return res.status(400).json({
                success: false,
                message: "Natureza inválida.",
            });
        }
        const data = await getBulletins({
            search: queryValue(req.query.search),
            status: status,
            nature: nature,
            startDate: queryValue(req.query.startDate),
            endDate: queryValue(req.query.endDate),
        });
        return res.json({
            success: true,
            data,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(400).json({
            success: false,
            message: error instanceof Error ? error.message : "Erro ao listar boletins.",
        });
    }
}
export async function getBulletin(req, res) {
    try {
        const { id } = req.params;
        const data = await getBulletinById(id);
        if (!data) {
            return res.status(404).json({
                success: false,
                message: "Boletim não encontrado.",
            });
        }
        return res.json({
            success: true,
            data,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Erro ao consultar boletim.",
        });
    }
}
export async function create(req, res) {
    try {
        const userId = req.user?.userId;
        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Usuário não autenticado.",
            });
        }
        const data = pickBody(req.body, [
            "occurrence",
            "title",
            "nature",
            "description",
            "eventDateTime",
            "eventLocation",
            "reporterName",
        ]);
        const bulletin = await createBulletin(data, userId);
        return res.status(201).json({
            success: true,
            data: bulletin,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Não foi possível criar o boletim.",
        });
    }
}
export async function update(req, res) {
    try {
        const { id } = req.params;
        const data = pickBody(req.body, editableFields);
        const bulletin = await updateBulletin(id, data);
        if (!bulletin) {
            return res.status(404).json({
                success: false,
                message: "Boletim não encontrado.",
            });
        }
        return res.json({
            success: true,
            data: bulletin,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Não foi possível atualizar o boletim.",
        });
    }
}
export async function updateStatus(req, res) {
    try {
        const { id } = req.params;
        const status = req.body.status;
        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Status inválido.",
            });
        }
        const userId = req.user?.userId;
        const role = req.user?.role;
        if (!userId || !role) {
            return res.status(401).json({
                success: false,
                message: "Usuário não autenticado.",
            });
        }
        const note = typeof req.body.note === "string" ? req.body.note : undefined;
        const bulletin = await updateBulletinStatus(id, status, { userId, role }, note);
        if (!bulletin) {
            return res.status(404).json({
                success: false,
                message: "Boletim não encontrado.",
            });
        }
        return res.json({
            success: true,
            data: bulletin,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Não foi possível alterar o status.",
        });
    }
}
export async function remove(req, res) {
    try {
        const { id } = req.params;
        const bulletin = await deleteBulletin(id);
        if (!bulletin) {
            return res.status(404).json({
                success: false,
                message: "Boletim não encontrado.",
            });
        }
        return res.json({
            success: true,
            message: "Boletim excluído.",
        });
    }
    catch (error) {
        console.error(error);
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Não foi possível excluir o boletim.",
        });
    }
}
