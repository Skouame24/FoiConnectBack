import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';

@Injectable()
export class CommentsService {
  constructor(private prisma: PrismaService) {}

  async create(testimonyId: string, userId: string, createCommentDto: CreateCommentDto) {
    const testimony = await this.prisma.testimony.findUnique({
      where: { id: testimonyId },
    });

    if (!testimony) {
      throw new NotFoundException(`Testimony #${testimonyId} not found`);
    }

    // Vérifier si c'est un sous-commentaire (parentId existe)
    if (createCommentDto.parentId) {
      const parentComment = await this.prisma.comment.findUnique({
        where: { id: createCommentDto.parentId },
      });

      if (!parentComment) {
        throw new NotFoundException(`Comment parent #${createCommentDto.parentId} not found`);
      }

      // Vérifier que le parent appartient au même témoignage
      if (parentComment.testimonyId !== testimonyId) {
        throw new ForbiddenException('Le commentaire parent doit appartenir au même témoignage');
      }
    } else {
      // Pour les commentaires principaux, on peut commenter même son propre témoignage
      // (suppression de la restriction)
    }

    return this.prisma.comment.create({
      data: {
        content: createCommentDto.content,
        parentId: createCommentDto.parentId || null,
        testimonyId,
        userId,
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
            replies: true,
            reactions: true,
          },
        },
      },
    });
  }

  async findAllByTestimony(testimonyId: string, currentUserId?: string, page = 1, limit = 5) {
    const testimony = await this.prisma.testimony.findUnique({
      where: { id: testimonyId },
    });

    if (!testimony) {
      throw new NotFoundException(`Testimony #${testimonyId} not found`);
    }

    const skip = (page - 1) * limit;

    // Compter le total de commentaires principaux
    const total = await this.prisma.comment.count({
      where: {
        testimonyId,
        parentId: null,
      },
    });

    // Récupérer seulement les commentaires principaux (sans parent) avec pagination
    const comments = await this.prisma.comment.findMany({
      where: {
        testimonyId,
        parentId: null, // Seulement les commentaires principaux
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
        replies: {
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
            _count: {
              select: {
                reactions: true,
              },
            },
          },
          orderBy: {
            createdAt: 'asc',
          },
        },
        _count: {
          select: {
            replies: true,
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

    // Transformer pour ajouter userReaction
    const transformedComments = comments.map(comment => ({
      ...comment,
      userReaction: comment.reactions && comment.reactions.length > 0 
        ? comment.reactions[0].type 
        : null,
      reactions: undefined, // Retirer le tableau reactions de la réponse
      replies: comment.replies.map(reply => ({
        ...reply,
        userReaction: reply.reactions && reply.reactions.length > 0 
          ? reply.reactions[0].type 
          : null,
        reactions: undefined,
      })),
    }));

    return {
      data: transformedComments,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1,
      },
    };
  }

  async update(id: string, userId: string, updateCommentDto: UpdateCommentDto) {
    const comment = await this.prisma.comment.findUnique({
      where: { id },
    });

    if (!comment) {
      throw new NotFoundException(`Comment #${id} not found`);
    }

    if (comment.userId !== userId) {
      throw new ForbiddenException('You can only update your own comments');
    }

    return this.prisma.comment.update({
      where: { id },
      data: updateCommentDto,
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
    const comment = await this.prisma.comment.findUnique({
      where: { id },
    });

    if (!comment) {
      throw new NotFoundException(`Comment #${id} not found`);
    }

    if (comment.userId !== userId) {
      throw new ForbiddenException('You can only delete your own comments');
    }

    await this.prisma.comment.delete({
      where: { id },
    });
  }
}