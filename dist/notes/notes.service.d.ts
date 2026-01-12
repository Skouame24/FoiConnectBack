import { PrismaService } from '../prisma/prisma.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
export declare class NotesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: string, createNoteDto: CreateNoteDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        content: string;
        verseId: string;
        userId: string;
    }>;
    findAllByUser(userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        content: string;
        verseId: string;
        userId: string;
    }[]>;
    findByVerse(userId: string, verseId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        content: string;
        verseId: string;
        userId: string;
    }[]>;
    findOne(id: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        content: string;
        verseId: string;
        userId: string;
    }>;
    update(id: string, userId: string, updateNoteDto: UpdateNoteDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        content: string;
        verseId: string;
        userId: string;
    }>;
    remove(id: string, userId: string): Promise<void>;
}
