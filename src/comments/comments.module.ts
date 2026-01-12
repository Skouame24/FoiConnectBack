import { Module } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CommentsController } from './comments.controller';
import { CommentReactionsService } from './comment-reactions.service';
import { CommentReactionsController } from './comment-reactions.controller';

@Module({
  controllers: [CommentsController, CommentReactionsController],
  providers: [CommentsService, CommentReactionsService],
})
export class CommentsModule {}