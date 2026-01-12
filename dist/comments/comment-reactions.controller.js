"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentReactionsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const comment_reactions_service_1 = require("./comment-reactions.service");
const create_comment_reaction_dto_1 = require("./dto/create-comment-reaction.dto");
let CommentReactionsController = class CommentReactionsController {
    constructor(commentReactionsService) {
        this.commentReactionsService = commentReactionsService;
    }
    create(commentId, req, createReactionDto) {
        return this.commentReactionsService.create(commentId, req.user.id, createReactionDto);
    }
    remove(commentId, req) {
        return this.commentReactionsService.remove(commentId, req.user.id);
    }
    getReactions(commentId) {
        return this.commentReactionsService.getReactionsByComment(commentId);
    }
};
exports.CommentReactionsController = CommentReactionsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Créer ou modifier une réaction sur un commentaire' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Réaction créée avec succès' }),
    __param(0, (0, common_1.Param)('commentId')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, create_comment_reaction_dto_1.CreateCommentReactionDto]),
    __metadata("design:returntype", void 0)
], CommentReactionsController.prototype, "create", null);
__decorate([
    (0, common_1.Delete)(),
    (0, swagger_1.ApiOperation)({ summary: 'Supprimer une réaction sur un commentaire' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Réaction supprimée avec succès' }),
    __param(0, (0, common_1.Param)('commentId')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], CommentReactionsController.prototype, "remove", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Obtenir les réactions d\'un commentaire' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Retourne les statistiques des réactions' }),
    __param(0, (0, common_1.Param)('commentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CommentReactionsController.prototype, "getReactions", null);
exports.CommentReactionsController = CommentReactionsController = __decorate([
    (0, swagger_1.ApiTags)('comments'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('comments/:commentId/reactions'),
    __metadata("design:paramtypes", [comment_reactions_service_1.CommentReactionsService])
], CommentReactionsController);
//# sourceMappingURL=comment-reactions.controller.js.map