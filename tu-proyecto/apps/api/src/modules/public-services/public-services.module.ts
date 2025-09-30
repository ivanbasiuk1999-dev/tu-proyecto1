import { Module } from '@nestjs/common';
import { PublicServicesController } from './public-services.controller';

@Module({
  controllers: [PublicServicesController],
})
export class PublicServicesModule {}
