import { CommentReactionsService } from './comment-reactions.service';
import { CreateCommentReactionDto } from './dto/create-comment-reaction.dto';
import { RequestWithUser } from '../types/request.types';
export declare class CommentReactionsController {
    private readonly commentReactionsService;
    constructor(commentReactionsService: CommentReactionsService);
    create(commentId: string, req: RequestWithUser, createReactionDto: CreateCommentReactionDto): Promise<({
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
    remove(commentId: string, req: RequestWithUser): Promise<void>;
    getReactions(commentId: string): Promise<{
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
