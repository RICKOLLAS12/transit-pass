import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import * as path from 'node:path';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Serve uploaded files at /uploads
  app.useStaticAssets(path.resolve('./uploads'), { prefix: '/uploads' });

  // Global prefix
  app.setGlobalPrefix('api');

  // CORS
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Swagger
  const config = new DocumentBuilder()
    .setTitle('TransitPass API')
    .setDescription(
      'API de la plateforme nationale de déclaration, taxation et contrôle des biens importés',
    )
    .setVersion('1.0')
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      'access-token',
    )
    .addTag('auth', 'Authentification')
    .addTag('users', 'Gestion des utilisateurs')
    .addTag('declarations', 'Déclarations')
    .addTag('parcel-receptions', 'Réception des colis')
    .addTag('taxes', 'Taxes')
    .addTag('tax-rules', 'Règles de taxation')
    .addTag('payments', 'Paiements')
    .addTag('invoices', 'Factures')
    .addTag('documents', 'Documents')
    .addTag('fees', 'Frais')
    .addTag('notifications', 'Notifications')
    .addTag('event-history', 'Historique des événements')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document, {
    swaggerOptions: { persistAuthorization: true },
  });

  const port = process.env.PORT || 3001;
  await app.listen(port);

  console.log(`\n🚀 TransitPass API running on http://localhost:${port}/api`);
  console.log(`📚 Swagger docs at  http://localhost:${port}/docs\n`);
}
bootstrap();
