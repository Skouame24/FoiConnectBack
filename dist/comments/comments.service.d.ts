import { PrismaService } from '../prisma/prisma.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
export declare class CommentsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(testimonyId: string, userId: string, createCommentDto: CreateCommentDto): Promise<{
        user: {
            id: string;
            name: string | null;
        };
        _count: {
            replies: number;
            reactions: number;
        };
    } & {
        id: string;
        testimonyId: string;
        userId: string;
        parentId: string | null;
        content: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findAllByTestimony(testimonyId: string, currentUserId?: string, page?: number, limit?: number): Promise<{
        data: {
            userReaction: import(".prisma/client").$Enums.ReactionType | null;
            reactions: undefined;
            replies: {
                userReaction: import(".prisma/client").$Enums.ReactionType | null;
                reactions: undefined;
                user: {
                    id: string;
                    name: string | null;
                };
                _count: {
                    reactions: number;
                };
                id: string;
                testimonyId: string;
                userId: string;
                parentId: string | null;
                content: string;
                createdAt: Date;
                updatedAt: Date;
            }[];
            user: {
                id: string;
                name: string | null;
            };
            _count: {
                replies: number;
                reactions: number;
            };
            id: string;
            testimonyId: string;
            userId: string;
            parentId: string | null;
            content: string;
            createdAt: Date;
            updatedAt: Date;
        }[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
            hasNext: boolean;
            hasPrev: boolean;
        };
    }>;
    update(id: string, userId: string, updateCommentDto: UpdateCommentDto): Promise<{
        user: {
            id: string;
            name: string | null;
        };
    } & {
        id: string;
        testimonyId: string;
        userId: string;
        parentId: string | null;
        content: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string, userId: string): Promise<void>;
}
