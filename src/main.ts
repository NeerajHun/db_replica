import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());

   if (process.env.SERVERINFO !== "production") {
    const config = new DocumentBuilder()
      .setTitle("DB Replica")
      .setDescription("DB Replica")
      .setVersion("1.0")
      .addTag("DB_Replica")
      .addBearerAuth()
      .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup("api", app, document);
  }
  
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
