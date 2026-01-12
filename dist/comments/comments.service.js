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
exports.CommentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let CommentsService = class CommentsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(testimonyId, userId, createCommentDto) {
        const testimony = await this.prisma.testimony.findUnique({
            where: { id: testimonyId },
        });
        if (!testimony) {
            throw new common_1.NotFoundException(`Testimony #${testimonyId} not found`);
        }
        if (createCommentDto.parentId) {
            const parentComment = await this.prisma.comment.findUnique({
                where: { id: createCommentDto.parentId },
            });
            if (!parentComment) {
                throw new common_1.NotFoundException(`Comment parent #${createCommentDto.parentId} not found`);
            }
            if (parentComment.testimonyId !== testimonyId) {
                throw new common_1.ForbiddenException('Le commentaire parent doit appartenir au même témoignage');
            }
        }
        else {
        }
        return this.prisma.comment.create({
            data: {
                content: createCommentDto.content,
                parentId: createCommentDto.parentId || null,
                testimonyId,
                userId,
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
                _count: {
                    select: {
                        replies: true,
                        reactions: true,
                    },
                },
            },
        });
    }
    async findAllByTestimony(testimonyId, currentUserId, page = 1, limit = 5) {
        const testimony = await this.prisma.testimony.findUnique({
            where: { id: testimonyId },
        });
        if (!testimony) {
            throw new common_1.NotFoundException(`Testimony #${testimonyId} not found`);
        }
        const skip = (page - 1) * limit;
        const total = await this.prisma.comment.count({
            where: {
                testimonyId,
                parentId: null,
            },
        });
        const comments = await this.prisma.comment.findMany({
            where: {
                testimonyId,
                parentId: null,
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
                reactions: currentUserId ? {
                    where: {
                        userId: currentUserId,
                    },
                } : false,
                replies: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                        reactions: currentUserId ? {
                            where: {
                                userId: currentUserId,
                            },
                        } : false,
                        _count: {
                            select: {
                                reactions: true,
                            },
                        },
                    },
                    orderBy: {
                        createdAt: 'asc',
                    },
                },
                _count: {
                    select: {
                        replies: true,
                        reactions: true,
                    },
                },
            },
            orderBy: {
                createdAt: 'desc',
            },
            skip,
            take: limit,
        });
        const transformedComments = comments.map(comment => ({
            ...comment,
            userReaction: comment.reactions && comment.reactions.length > 0
                ? comment.reactions[0].type
                : null,
            reactions: undefined,
            replies: comment.replies.map(reply => ({
                ...reply,
                userReaction: reply.reactions && reply.reactions.length > 0
                    ? reply.reactions[0].type
                    : null,
                reactions: undefined,
            })),
        }));
        return {
            data: transformedComments,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
                hasNext: page * limit < total,
                hasPrev: page > 1,
            },
        };
    }
    async update(id, userId, updateCommentDto) {
        const comment = await this.prisma.comment.findUnique({
            where: { id },
        });
        if (!comment) {
            throw new common_1.NotFoundException(`Comment #${id} not found`);
        }
        if (comment.userId !== userId) {
            throw new common_1.ForbiddenException('You can only update your own comments');
        }
        return this.prisma.comment.update({
            where: { id },
            data: updateCommentDto,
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
    async remove(id, userId) {
        const comment = await this.prisma.comment.findUnique({
            where: { id },
        });
        if (!comment) {
            throw new common_1.NotFoundException(`Comment #${id} not found`);
        }
        if (comment.userId !== userId) {
            throw new common_1.ForbiddenException('You can only delete your own comments');
        }
        await this.prisma.comment.delete({
            where: { id },
        });
    }
};
exports.CommentsService = CommentsService;
exports.CommentsService = CommentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CommentsService);
//# sourceMappingURL=comments.service.js.map