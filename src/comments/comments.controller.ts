import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, Query } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { RequestWithUser } from '../types/request.types';

@ApiTags('comments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('testimonies/:testimonyId/comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post()
  @ApiOperation({ summary: 'Create comment' })
  @ApiResponse({ status: 201, description: 'Comment created successfully' })
  create(
    @Param('testimonyId') testimonyId: string,
    @Request() req: RequestWithUser,
    @Body() createCommentDto: CreateCommentDto,
  ) {
    return this.commentsService.create(testimonyId, req.user.id, createCommentDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all comments for a testimony (paginated)' })
  @ApiResponse({ status: 200, description: 'Return all comments for a testimony' })
  findAll(
    @Param('testimonyId') testimonyId: string,
    @Request() req: RequestWithUser,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const pageNumber = page ? Number(page) : 1;
    const limitNumber = limit ? Number(limit) : 5; // Par défaut 5 commentaires par page
    return this.commentsService.findAllByTestimony(testimonyId, req.user.id, pageNumber, limitNumber);
  }

  @Post(':commentId/reply')
  @ApiOperation({ summary: 'Reply to a comment' })
  @ApiResponse({ status: 201, description: 'Reply created successfully' })
  reply(
    @Param('testimonyId') testimonyId: string,
    @Param('commentId') commentId: string,
    @Request() req: RequestWithUser,
    @Body() createCommentDto: CreateCommentDto,
  ) {
    // Forcer le parentId à être le commentId de la route
    return this.commentsService.create(testimonyId, req.user.id, {
      ...createCommentDto,
      parentId: commentId,
    });
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update comment' })
  @ApiResponse({ status: 200, description: 'Comment updated successfully' })
  update(
    @Param('id') id: string,
    @Request() req: RequestWithUser,
    @Body() updateCommentDto: UpdateCommentDto,
  ) {
    return this.commentsService.update(id, req.user.id, updateCommentDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete comment' })
  @ApiResponse({ status: 200, description: 'Comment deleted successfully' })
  remove(@Param('id') id: string, @Request() req: RequestWithUser) {
    return this.commentsService.remove(id, req.user.id);
  }
}