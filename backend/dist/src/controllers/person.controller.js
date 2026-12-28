import { createPerson, createPersonLink, deletePersonLink, getPeople, getPersonById, getPersonLinks, updatePerson, updatePersonStatus, } from "../services/person.service.js";
const validStatuses = ["ATIVO", "INATIVO", "ARQUIVADO"];
const validTargetTypes = ["OCCURRENCE", "BULLETIN"];
const validRelationships = [
    "COMUNICANTE",
    "VITIMA",
    "TESTEMUNHA",
    "ENVOLVIDO",
    "RESPONSAVEL",
    "OUTRO",
];
function queryString(value) {
    return typeof value === "string" ? value : undefined;
}
export async function listPeople(req, res) {
    try {
        const status = queryString(req.query.status);
        if (status && !validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Situação inválida.",
            });
        }
        const data = await getPeople({
            search: queryString(req.query.search),
            status: status,
        });
        return res.json({
            success: true,
            data,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Erro ao listar pessoas.",
        });
    }
}
export async function getPerson(req, res) {
    try {
        const { id } = req.params;
        const person = await getPersonById(id);
        if (!person) {
            return res.status(404).json({
                success: false,
                message: "Cadastro não encontrado.",
            });
        }
        return res.json({
            success: true,
            data: person,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Erro ao consultar cadastro.",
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
        const data = {
            fullName: req.body.fullName,
            alias: req.body.alias,
            notes: req.body.notes,
        };
        const person = await createPerson(data, userId);
        return res.status(201).json({
            success: true,
            data: person,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Não foi possível cadastrar a pessoa.",
        });
    }
}
export async function update(req, res) {
    try {
        const { id } = req.params;
        const data = {};
        if (typeof req.body.fullName === "string") {
            data.fullName = req.body.fullName;
        }
        if (typeof req.body.alias === "string") {
            data.alias = req.body.alias;
        }
        if (typeof req.body.notes === "string") {
            data.notes = req.body.notes;
        }
        const person = await updatePerson(id, data);
        if (!person) {
            return res.status(404).json({
                success: false,
                message: "Cadastro não encontrado.",
            });
        }
        return res.json({
            success: true,
            data: person,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Não foi possível atualizar o cadastro.",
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
                message: "Situação inválida.",
            });
        }
        const person = await updatePersonStatus(id, status);
        if (!person) {
            return res.status(404).json({
                success: false,
                message: "Cadastro não encontrado.",
            });
        }
        return res.json({
            success: true,
            data: person,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(400).json({
            success: false,
            message: "Não foi possível alterar a situação.",
        });
    }
}
export async function listPersonLinks(req, res) {
    try {
        const { id } = req.params;
        const person = await getPersonById(id);
        if (!person) {
            return res.status(404).json({
                success: false,
                message: "Pessoa não encontrada.",
            });
        }
        const data = await getPersonLinks(id);
        return res.json({
            success: true,
            data,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(400).json({
            success: false,
            message: error instanceof Error ? error.message : "Erro ao consultar vínculos.",
        });
    }
}
export async function createLink(req, res) {
    try {
        const { id } = req.params;
        const userId = req.user?.userId;
        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Usuário não autenticado.",
            });
        }
        const { targetType, target, relationship, description } = req.body;
        if (!validTargetTypes.includes(targetType) ||
            !validRelationships.includes(relationship) ||
            typeof target !== "string") {
            return res.status(400).json({
                success: false,
                message: "Dados do vínculo inválidos.",
            });
        }
        const data = await createPersonLink(id, {
            targetType,
            target,
            relationship,
            description,
        }, userId);
        return res.status(201).json({
            success: true,
            data,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Não foi possível criar o vínculo.",
        });
    }
}
export async function removeLink(req, res) {
    try {
        const { id, linkId } = req.params;
        const link = await deletePersonLink(id, linkId);
        if (!link) {
            return res.status(404).json({
                success: false,
                message: "Vínculo não encontrado.",
            });
        }
        return res.json({
            success: true,
            message: "Vínculo removido.",
        });
    }
    catch (error) {
        console.error(error);
        return res.status(400).json({
            success: false,
            message: "Não foi possível remover o vínculo.",
        });
    }
}
