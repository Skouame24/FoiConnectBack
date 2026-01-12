import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCommentReactionDto } from './dto/create-comment-reaction.dto';
import { ReactionType } from '@prisma/client';

@Injectable()
export class CommentReactionsService {
  constructor(private prisma: PrismaService) {}

  async create(commentId: string, userId: string, createReactionDto: CreateCommentReactionDto) {
    const comment = await this.prisma.comment.findUnique({
      where: { id: commentId },
    });

    if (!comment) {
      throw new NotFoundException(`Commentaire #${commentId} non trouvé`);
    }

    // Vérifier si l'utilisateur a déjà réagi
    const existingReaction = await this.prisma.commentReaction.findUnique({
      where: {
        commentId_userId: {
          commentId,
          userId,
        },
      },
    });

    if (existingReaction) {
      // Si la réaction existe déjà avec le même type, on la supprime (toggle)
      if (existingReaction.type === createReactionDto.type) {
        await this.prisma.commentReaction.delete({
          where: {
            commentId_userId: {
              commentId,
              userId,
            },
          },
        });
        return { message: 'Réaction supprimée', deleted: true };
      } else {
        // Sinon, on met à jour le type
        return this.prisma.commentReaction.update({
          where: {
            commentId_userId: {
              commentId,
              userId,
            },
          },
          data: {
            type: createReactionDto.type,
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
    }

    return this.prisma.commentReaction.create({
      data: {
        type: createReactionDto.type,
        commentId,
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

  async remove(commentId: string, userId: string) {
    const reaction = await this.prisma.commentReaction.findUnique({
      where: {
        commentId_userId: {
          commentId,
          userId,
        },
      },
    });

    if (!reaction) {
      throw new NotFoundException('Réaction non trouvée');
    }

    await this.prisma.commentReaction.delete({
      where: {
        commentId_userId: {
          commentId,
          userId,
        },
      },
    });
  }

  async getReactionsByComment(commentId: string) {
    const comment = await this.prisma.comment.findUnique({
      where: { id: commentId },
      include: {
        reactions: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });

    if (!comment) {
      throw new NotFoundException(`Commentaire #${commentId} non trouvé`);
    }

    const reactionStats = comment.reactions.reduce((acc, reaction) => {
      acc[reaction.type] = (acc[reaction.type] || 0) + 1;
      return acc;
    }, {} as Record<ReactionType, number>);

    return {
      total: comment.reactions.length,
      stats: Object.entries(reactionStats).map(([type, count]) => ({
        type,
        count,
      })),
      reactions: comment.reactions,
    };
  }
}
