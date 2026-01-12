import { PrismaService } from '../prisma/prisma.service';
import { CreateCommentReactionDto } from './dto/create-comment-reaction.dto';
export declare class CommentReactionsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(commentId: string, userId: string, createReactionDto: CreateCommentReactionDto): Promise<({
        user: {
            name: string | null;
            id: string;
        };
    } & {
        id: string;
        createdAt: Date;
        userId: string;
        type: import(".prisma/client").$Enums.ReactionType;
        commentId: string;
    }) | {
        message: string;
        deleted: boolean;
    }>;
    remove(commentId: string, userId: string): Promise<void>;
    getReactionsByComment(commentId: string): Promise<{
        total: number;
        stats: {
            type: string;
            count: number;
        }[];
        reactions: ({
            user: {
                name: string | null;
                id: string;
            };
        } & {
            id: string;
            createdAt: Date;
            userId: string;
            type: import(".prisma/client").$Enums.ReactionType;
            commentId: string;
        })[];
    }>;
}
