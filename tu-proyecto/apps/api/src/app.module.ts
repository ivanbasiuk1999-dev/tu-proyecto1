import { Module } from '@nestjs/common';
import { PrismaModule } from 'nestjs-prisma';
import { HealthModule } from './modules/health/health.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { PublicServicesModule } from './modules/public-services/public-services.module';

@Module({
  imports: [
    PrismaModule.forRoot({ isGlobal: true }),
    HealthModule,
    CategoriesModule,
    PublicServicesModule,
  ],
})
export class AppModule {}
