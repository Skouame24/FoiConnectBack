import { Controller, Get, Param, Query, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { TestimoniesService } from './testimonies.service';
import { RequestWithUser } from '../types/request.types';

@ApiTags('testimonies')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('users/:userId/testimonies')
export class UserTestimoniesController {
  constructor(private readonly testimoniesService: TestimoniesService) {}

  @Get()
  @ApiOperation({ summary: 'Obtenir les témoignages personnels d’un utilisateur' })
  @ApiResponse({ status: 200, description: 'Retourne les témoignages de cet utilisateur' })
  findUserTestimonies(
    @Param('userId') userId: string,
    @Query('page') page = '1',
    @Query('limit') limit = '30',
    @Request() req: RequestWithUser,
  ) {
    const pageNumber = Number(page) || 1;
    const limitNumber = Number(limit) || 30;
    return this.testimoniesService.findByUser(userId, pageNumber, limitNumber, req.user.id);
  }
}

