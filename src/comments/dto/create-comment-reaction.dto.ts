import { IsEnum } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { ReactionType } from '@prisma/client';

export class CreateCommentReactionDto {
  @ApiProperty({ 
    example: 'LIKE', 
    enum: ReactionType,
    description: 'Type de réaction : LIKE ou HEART (accepte aussi minuscules)'
  })
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      const upper = value.toUpperCase();
      if (upper === 'LIKE' || upper === 'HEART') {
        return upper;
      }
    }
    return value;
  })
  @IsEnum(ReactionType)
  type: ReactionType;
}
