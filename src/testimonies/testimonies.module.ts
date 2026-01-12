import { Module } from '@nestjs/common';
import { TestimoniesService } from './testimonies.service';
import { TestimoniesController } from './testimonies.controller';
import { UserTestimoniesController } from './user-testimonies.controller';

@Module({
  controllers: [TestimoniesController, UserTestimoniesController],
  providers: [TestimoniesService],
})
export class TestimoniesModule {}