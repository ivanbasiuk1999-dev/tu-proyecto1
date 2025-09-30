"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    // Usuario proveedor demo
    const providerUser = await prisma.user.upsert({
        where: { email: 'pro@demo.com' },
        update: {},
        create: {
            email: 'pro@demo.com',
            fullName: 'Proveedor Demo',
            role: client_1.UserRole.PROVIDER,
        },
    });
    // Crear Provider ligado al user
    const provider = await prisma.provider.upsert({
        where: { userId: providerUser.id },
        update: { bio: 'Electricista matriculado', city: 'Córdoba' },
        create: { userId: providerUser.id, bio: 'Electricista matriculado', city: 'Córdoba' },
    });
    // Categorías + templates
    const catElectricidad = await prisma.category.upsert({
        where: { slug: 'electricidad' },
        update: {},
        create: { slug: 'electricidad', name: 'Electricidad' },
    });
    const catPlomeria = await prisma.category.upsert({
        where: { slug: 'plomeria' },
        update: {},
        create: { slug: 'plomeria', name: 'Plomería' },
    });
    const tCambiarLampara = await prisma.serviceTemplate.upsert({
        where: { slug: 'cambiar-lampara' },
        update: {},
        create: {
            slug: 'cambiar-lampara',
            title: 'Cambiar lámpara/bombilla',
            description: 'Reemplazo de lámpara estándar en domicilio',
            unit: 'por trabajo',
            categoryId: catElectricidad.id,
        },
    });
    const tDestaparCanio = await prisma.serviceTemplate.upsert({
        where: { slug: 'destapar-canio' },
        update: {},
        create: {
            slug: 'destapar-canio',
            title: 'Destapar caño simple',
            description: 'Destape leve sin rotura',
            unit: 'por trabajo',
            categoryId: catPlomeria.id,
        },
    });
    // Provider publica dos servicios básicos (precios en centavos)
    await prisma.providerService.upsert({
        where: { id: 'seed-1' },
        update: {},
        create: {
            id: 'seed-1',
            providerId: provider.id,
            templateId: tCambiarLampara.id,
            title: 'Cambiar lámpara',
            basePriceCents: 8000 * 100,
            currency: 'ARS',
            city: 'Córdoba',
        },
    });
    await prisma.providerService.upsert({
        where: { id: 'seed-2' },
        update: {},
        create: {
            id: 'seed-2',
            providerId: provider.id,
            templateId: tDestaparCanio.id,
            title: 'Destapar caño simple',
            basePriceCents: 15000 * 100,
            currency: 'ARS',
            city: 'Córdoba',
        },
    });
    console.log('✅ Seed OK');
}
main().catch((e) => {
    console.error(e);
    process.exit(1);
}).finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map