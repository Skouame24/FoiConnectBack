import { IsString, IsOptional, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCommentDto {
  @ApiProperty({ example: 'Contenu du commentaire' })
  @IsString()
  content: string;

  @ApiProperty({ example: 'uuid-du-commentaire-parent', required: false, description: 'ID du commentaire parent pour créer une réponse' })
  @IsOptional()
  @IsUUID()
  parentId?: string;
}