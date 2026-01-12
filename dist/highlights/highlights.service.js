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
exports.HighlightsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let HighlightsService = class HighlightsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, createHighlightDto) {
        return this.prisma.highlight.upsert({
            where: {
                userId_verseId: {
                    userId,
                    verseId: createHighlightDto.verseId,
                },
            },
            update: {
                color: createHighlightDto.color,
            },
            create: {
                ...createHighlightDto,
                userId,
            },
        });
    }
    async findAllByUser(userId) {
        return this.prisma.highlight.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findByVerse(userId, verseId) {
        return this.prisma.highlight.findMany({
            where: {
                userId,
                verseId,
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async remove(id, userId) {
        const highlight = await this.prisma.highlight.findUnique({
            where: { id },
        });
        if (!highlight) {
            throw new common_1.NotFoundException(`Highlight #${id} not found`);
        }
        if (highlight.userId !== userId) {
            throw new common_1.ForbiddenException('You can only delete your own highlights');
        }
        await this.prisma.highlight.delete({
            where: { id },
        });
    }
};
exports.HighlightsService = HighlightsService;
exports.HighlightsService = HighlightsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], HighlightsService);
//# sourceMappingURL=highlights.service.js.map