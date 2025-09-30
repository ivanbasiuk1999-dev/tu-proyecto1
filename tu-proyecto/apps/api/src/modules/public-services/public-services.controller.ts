import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PrismaService } from 'nestjs-prisma';

@ApiTags('public-services')
@Controller('public-services')
export class PublicServicesController {
  constructor(private prisma: PrismaService) {}

  @Get()
  list(
    @Query('city') city?: string,
    @Query('category') categorySlug?: string,
  ) {
    return this.prisma.providerService.findMany({
      where: {
        isActive: true,
        city: city || undefined,
        template: categorySlug ? { category: { slug: categorySlug } } : undefined,
      },
      select: {
        id: true,
        title: true,
        basePriceCents: true,
        currency: true,
        city: true,
        template: {
          select: {
            slug: true,
            title: true,
            category: { select: { slug: true, name: true } },
          },
        },
        provider: {
          select: {
            user: { select: { fullName: true } },
            city: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
