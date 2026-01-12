import { TestimoniesService } from './testimonies.service';
import { RequestWithUser } from '../types/request.types';
export declare class UserTestimoniesController {
    private readonly testimoniesService;
    constructor(testimoniesService: TestimoniesService);
    findUserTestimonies(userId: string, page: string | undefined, limit: string | undefined, req: RequestWithUser): Promise<{
        userReaction: import(".prisma/client").$Enums.ReactionType | null;
        reactions: undefined;
        user: {
            id: string;
            name: string | null;
        };
        comments: ({
            user: {
                id: string;
                name: string | null;
            };
        } & {
            id: string;
            userId: string;
            content: string;
            createdAt: Date;
            updatedAt: Date;
            testimonyId: string;
            parentId: string | null;
        })[];
        _count: {
            comments: number;
            reactions: number;
        };
        id: string;
        userId: string;
        title: string;
        content: string | null;
        isPublished: boolean;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
}
