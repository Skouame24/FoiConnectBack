import { TestimoniesService } from './testimonies.service';
import { CreateTestimonyDto } from './dto/create-testimony.dto';
import { UpdateTestimonyDto } from './dto/update-testimony.dto';
import { RequestWithUser } from 'src/types/request.types';
export declare class TestimoniesController {
    private readonly testimoniesService;
    constructor(testimoniesService: TestimoniesService);
    create(req: RequestWithUser, createTestimonyDto: CreateTestimonyDto): Promise<{
        user: {
            id: string;
            name: string | null;
        };
    } & {
        id: string;
        userId: string;
        title: string;
        content: string | null;
        isPublished: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findAll(req: RequestWithUser): Promise<{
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
    findDrafts(req: RequestWithUser): Promise<({
        user: {
            id: string;
            name: string | null;
        };
        _count: {
            comments: number;
            reactions: number;
        };
    } & {
        id: string;
        userId: string;
        title: string;
        content: string | null;
        isPublished: boolean;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    findOne(id: string, req: RequestWithUser): Promise<{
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
    }>;
    update(id: string, req: RequestWithUser, updateTestimonyDto: UpdateTestimonyDto): Promise<{
        user: {
            id: string;
            name: string | null;
        };
    } & {
        id: string;
        userId: string;
        title: string;
        content: string | null;
        isPublished: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    publish(id: string, req: RequestWithUser): Promise<{
        user: {
            id: string;
            name: string | null;
        };
    } & {
        id: string;
        userId: string;
        title: string;
        content: string | null;
        isPublished: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string, req: RequestWithUser): Promise<void>;
}
