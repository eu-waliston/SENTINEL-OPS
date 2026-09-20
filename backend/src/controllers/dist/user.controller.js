"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
exports.__esModule = true;
exports.listByRole = exports.remove = exports.updateStatus = exports.update = exports.create = exports.getUser = exports.listUsers = void 0;
var user_service_js_1 = require("../services/user.service.js");
var http_response_js_1 = require("../utils/http.response.js");
function listUsers(req, res) {
    return __awaiter(this, void 0, Promise, function () {
        var _a, search, role, active, users;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _a = req.query, search = _a.search, role = _a.role, active = _a.active;
                    return [4 /*yield*/, user_service_js_1.getUsers({
                            search: typeof search === "string"
                                ? search
                                : undefined,
                            role: typeof role === "string"
                                ? role
                                : undefined,
                            active: active === "true"
                                ? true
                                : active === "false"
                                    ? false
                                    : undefined
                        })];
                case 1:
                    users = _b.sent();
                    res.status(200).json({
                        success: true,
                        data: users
                    });
                    return [2 /*return*/];
            }
        });
    });
}
exports.listUsers = listUsers;
function getUser(req, res) {
    return __awaiter(this, void 0, Promise, function () {
        var user;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, user_service_js_1.getUserById(req.params.id)];
                case 1:
                    user = _a.sent();
                    http_response_js_1.ok(res, user);
                    return [2 /*return*/];
            }
        });
    });
}
exports.getUser = getUser;
function create(req, res) {
    return __awaiter(this, void 0, Promise, function () {
        var user;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, user_service_js_1.createUser(req.body)];
                case 1:
                    user = _a.sent();
                    http_response_js_1.created(res, user);
                    return [2 /*return*/];
            }
        });
    });
}
exports.create = create;
function update(req, res) {
    return __awaiter(this, void 0, Promise, function () {
        var user;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, user_service_js_1.updateUser(req.params.id, req.body)];
                case 1:
                    user = _a.sent();
                    http_response_js_1.ok(res, user);
                    return [2 /*return*/];
            }
        });
    });
}
exports.update = update;
function updateStatus(req, res) {
    return __awaiter(this, void 0, Promise, function () {
        var active, user;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    active = req.body.active;
                    if (typeof active !== "boolean") {
                        http_response_js_1.badRequest(res);
                        return [2 /*return*/];
                    }
                    return [4 /*yield*/, user_service_js_1.updateUserStatus(req.params.id, active)];
                case 1:
                    user = _a.sent();
                    http_response_js_1.ok(res, user);
                    return [2 /*return*/];
            }
        });
    });
}
exports.updateStatus = updateStatus;
function remove(req, res) {
    var _a;
    return __awaiter(this, void 0, Promise, function () {
        var user;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, user_service_js_1.deleteUser(req.params.id, (_a = req.user) === null || _a === void 0 ? void 0 : _a.userId)];
                case 1:
                    user = _b.sent();
                    http_response_js_1.ok(res, user);
                    return [2 /*return*/];
            }
        });
    });
}
exports.remove = remove;
function listByRole(req, res) {
    return __awaiter(this, void 0, Promise, function () {
        var users;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, user_service_js_1.getUsersByRole(req.params.role)];
                case 1:
                    users = _a.sent();
                    http_response_js_1.ok(res, users);
                    return [2 /*return*/];
            }
        });
    });
}
exports.listByRole = listByRole;
