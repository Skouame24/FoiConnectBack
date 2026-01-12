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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentReactionsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let CommentReactionsService = class CommentReactionsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(commentId, userId, createReactionDto) {
        const comment = await this.prisma.comment.findUnique({
            where: { id: commentId },
        });
        if (!comment) {
            throw new common_1.NotFoundException(`Commentaire #${commentId} non trouvé`);
        }
        const existingReaction = await this.prisma.commentReaction.findUnique({
            where: {
                commentId_userId: {
                    commentId,
                    userId,
                },
            },
        });
        if (existingReaction) {
            if (existingReaction.type === createReactionDto.type) {
                await this.prisma.commentReaction.delete({
                    where: {
                        commentId_userId: {
                            commentId,
                            userId,
                        },
                    },
                });
                return { message: 'Réaction supprimée', deleted: true };
            }
            else {
                return this.prisma.commentReaction.update({
                    where: {
                        commentId_userId: {
                            commentId,
                            userId,
                        },
                    },
                    data: {
                        type: createReactionDto.type,
                    },
                    include: {
                        user: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                    },
                });
            }
        }
        return this.prisma.commentReaction.create({
            data: {
                type: createReactionDto.type,
                commentId,
                userId,
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
        });
    }
    async remove(commentId, userId) {
        const reaction = await this.prisma.commentReaction.findUnique({
            where: {
                commentId_userId: {
                    commentId,
                    userId,
                },
            },
        });
        if (!reaction) {
            throw new common_1.NotFoundException('Réaction non trouvée');
        }
        await this.prisma.commentReaction.delete({
            where: {
                commentId_userId: {
                    commentId,
                    userId,
                },
            },
        });
    }
    async getReactionsByComment(commentId) {
        const comment = await this.prisma.comment.findUnique({
            where: { id: commentId },
            include: {
                reactions: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                    },
                },
            },
        });
        if (!comment) {
            throw new common_1.NotFoundException(`Commentaire #${commentId} non trouvé`);
        }
        const reactionStats = comment.reactions.reduce((acc, reaction) => {
            acc[reaction.type] = (acc[reaction.type] || 0) + 1;
            return acc;
        }, {});
        return {
            total: comment.reactions.length,
            stats: Object.entries(reactionStats).map(([type, count]) => ({
                type,
                count,
            })),
            reactions: comment.reactions,
        };
    }
};
exports.CommentReactionsService = CommentReactionsService;
exports.CommentReactionsService = CommentReactionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CommentReactionsService);
//# sourceMappingURL=comment-reactions.service.js.map