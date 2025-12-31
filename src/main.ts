import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import helmet from 'helmet';
import * as bodyParser from 'body-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(helmet());
  app.enableCors({// Enables CORS (Cross-Origin Resource Sharing) so your frontend (running on a different domain or port) can make requests to your backend.
    origin:'*',// accept request from any domains origin : 'deployedapp.com',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowedHeaders: 'Content-Type, Accept,Authorization,X-Requested-with',
    credentials:true,
  });

  app.use(bodyParser.json({ limit: '10mb' }));
  app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }));

  const configService = app.get(ConfigService);
  const PORT =configService.getOrThrow<number>('PORT');
  await app.listen(PORT,'0.0.0.0', () => { // Listen on all network interfaces ANY IP FOR 0.0.0.0
    console.log(`Server is running on http://localhost:${PORT}`)
  });
}
bootstrap();
