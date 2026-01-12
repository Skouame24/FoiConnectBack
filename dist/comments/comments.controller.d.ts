import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { RequestWithUser } from '../types/request.types';
export declare class CommentsController {
    private readonly commentsService;
    constructor(commentsService: CommentsService);
    create(testimonyId: string, req: RequestWithUser, createCommentDto: CreateCommentDto): Promise<{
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
    findAll(testimonyId: string, req: RequestWithUser, page?: string, limit?: string): Promise<{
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
    reply(testimonyId: string, commentId: string, req: RequestWithUser, createCommentDto: CreateCommentDto): Promise<{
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
    update(id: string, req: RequestWithUser, updateCommentDto: UpdateCommentDto): Promise<{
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
    remove(id: string, req: RequestWithUser): Promise<void>;
}
