import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTestimonyDto } from './dto/create-testimony.dto';
import { UpdateTestimonyDto } from './dto/update-testimony.dto';

@Injectable()
export class TestimoniesService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, createTestimonyDto: CreateTestimonyDto) {
    return this.prisma.testimony.create({
      data: {
        ...createTestimonyDto,
        userId,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  async findAll(currentUserId?: string) {
    const testimonies = await this.prisma.testimony.findMany({
      where: {
        isPublished: true,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
        reactions: currentUserId ? {
          where: {
            userId: currentUserId,
          },
        } : false,
        comments: {
          take: 3, // Limiter à 3 commentaires récents pour l'aperçu
          orderBy: {
            createdAt: 'desc',
          },
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        _count: {
          select: {
            comments: true,
            reactions: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    // Transformer pour ajouter userReaction
    return testimonies.map(testimony => ({
      ...testimony,
      userReaction: testimony.reactions && testimony.reactions.length > 0 
        ? testimony.reactions[0].type 
        : null,
      reactions: undefined, // Retirer le tableau reactions de la réponse
      // Garder les commentaires dans la réponse (aperçu)
    }));
  }

  async findByUser(userId: string, page = 1, limit = 30, currentUserId?: string) {
    const skip = (page - 1) * limit;

    const testimonies = await this.prisma.testimony.findMany({
      where: {
        userId,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
        reactions: currentUserId ? {
          where: {
            userId: currentUserId,
          },
        } : false,
        comments: {
          take: 3, // Aperçu de 3 commentaires
          orderBy: {
            createdAt: 'desc',
          },
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        _count: {
          select: {
            comments: true,
            reactions: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      skip,
      take: limit,
    });

    return testimonies.map(testimony => ({
      ...testimony,
      userReaction: testimony.reactions && testimony.reactions.length > 0 
        ? testimony.reactions[0].type 
        : null,
      reactions: undefined, // Retirer le tableau reactions de la réponse
    }));
  }

  async findDrafts(userId: string) {
    return this.prisma.testimony.findMany({
      where: {
        userId,
        isPublished: false,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
        _count: {
          select: {
            comments: true,
            reactions: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string, currentUserId?: string) {
    const testimony = await this.prisma.testimony.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
        reactions: currentUserId ? {
          where: {
            userId: currentUserId,
          },
        } : false,
        comments: {
          take: 5, // Aperçu de 5 commentaires pour le détail
          orderBy: {
            createdAt: 'desc',
          },
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        _count: {
          select: {
            comments: true,
            reactions: true,
          },
        },
      },
    });

    if (!testimony) {
      throw new NotFoundException(`Témoignage #${id} non trouvé`);
    }

    return {
      ...testimony,
      userReaction: testimony.reactions && testimony.reactions.length > 0 
        ? testimony.reactions[0].type 
        : null,
      reactions: undefined, // Retirer le tableau reactions de la réponse
    };
  }

  async update(id: string, userId: string, updateTestimonyDto: UpdateTestimonyDto) {
    const testimony = await this.findOne(id);

    if (testimony.userId !== userId) {
      throw new ForbiddenException('Vous ne pouvez modifier que vos propres témoignages');
    }

    return this.prisma.testimony.update({
      where: { id },
      data: updateTestimonyDto,
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  async publish(id: string, userId: string) {
    const testimony = await this.findOne(id);

    if (testimony.userId !== userId) {
      throw new ForbiddenException('Vous ne pouvez publier que vos propres témoignages');
    }

    return this.prisma.testimony.update({
      where: { id },
      data: { isPublished: true },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  async remove(id: string, userId: string) {
    const testimony = await this.findOne(id);

    if (testimony.userId !== userId) {
      throw new ForbiddenException('Vous ne pouvez supprimer que vos propres témoignages');
    }

    await this.prisma.testimony.delete({
      where: { id },
    });
  }
}