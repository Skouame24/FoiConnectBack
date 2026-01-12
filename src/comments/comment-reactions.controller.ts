import { Controller, Post, Delete, Get, Param, UseGuards, Request, Body } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CommentReactionsService } from './comment-reactions.service';
import { CreateCommentReactionDto } from './dto/create-comment-reaction.dto';
import { RequestWithUser } from '../types/request.types';

@ApiTags('comments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('comments/:commentId/reactions')
export class CommentReactionsController {
  constructor(private readonly commentReactionsService: CommentReactionsService) {}

  @Post()
  @ApiOperation({ summary: 'Créer ou modifier une réaction sur un commentaire' })
  @ApiResponse({ status: 201, description: 'Réaction créée avec succès' })
  create(
    @Param('commentId') commentId: string,
    @Request() req: RequestWithUser,
    @Body() createReactionDto: CreateCommentReactionDto,
  ) {
    return this.commentReactionsService.create(commentId, req.user.id, createReactionDto);
  }

  @Delete()
  @ApiOperation({ summary: 'Supprimer une réaction sur un commentaire' })
  @ApiResponse({ status: 200, description: 'Réaction supprimée avec succès' })
  remove(
    @Param('commentId') commentId: string,
    @Request() req: RequestWithUser,
  ) {
    return this.commentReactionsService.remove(commentId, req.user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Obtenir les réactions d\'un commentaire' })
  @ApiResponse({ status: 200, description: 'Retourne les statistiques des réactions' })
  getReactions(@Param('commentId') commentId: string) {
    return this.commentReactionsService.getReactionsByComment(commentId);
  }
}
