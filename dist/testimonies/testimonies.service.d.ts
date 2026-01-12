import { PrismaService } from '../prisma/prisma.service';
import { CreateTestimonyDto } from './dto/create-testimony.dto';
import { UpdateTestimonyDto } from './dto/update-testimony.dto';
export declare class TestimoniesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: string, createTestimonyDto: CreateTestimonyDto): Promise<{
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
    findAll(currentUserId?: string): Promise<{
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
    findByUser(userId: string, page?: number, limit?: number, currentUserId?: string): Promise<{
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
    findDrafts(userId: string): Promise<({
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
    findOne(id: string, currentUserId?: string): Promise<{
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
    update(id: string, userId: string, updateTestimonyDto: UpdateTestimonyDto): Promise<{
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
    publish(id: string, userId: string): Promise<{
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
    remove(id: string, userId: string): Promise<void>;
}
