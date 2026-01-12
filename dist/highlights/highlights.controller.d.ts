import { HighlightsService } from './highlights.service';
import { CreateHighlightDto } from './dto/create-highlight.dto';
import { RequestWithUser } from '../types/request.types';
export declare class HighlightsController {
    private readonly highlightsService;
    constructor(highlightsService: HighlightsService);
    create(req: RequestWithUser, createHighlightDto: CreateHighlightDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        verseId: string;
        color: string;
        userId: string;
    }>;
    findAll(req: RequestWithUser): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        verseId: string;
        color: string;
        userId: string;
    }[]>;
    findByVerse(req: RequestWithUser, verseId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        verseId: string;
        color: string;
        userId: string;
    }[]>;
    remove(req: RequestWithUser, id: string): Promise<void>;
}
