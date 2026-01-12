import { PrismaService } from '../prisma/prisma.service';
import { CreateHighlightDto } from './dto/create-highlight.dto';
export declare class HighlightsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: string, createHighlightDto: CreateHighlightDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        verseId: string;
        color: string;
        userId: string;
    }>;
    findAllByUser(userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        verseId: string;
        color: string;
        userId: string;
    }[]>;
    findByVerse(userId: string, verseId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        verseId: string;
        color: string;
        userId: string;
    }[]>;
    remove(id: string, userId: string): Promise<void>;
}
