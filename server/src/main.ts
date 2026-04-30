/**
 * 应用入口文件
 */

import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { existsSync } from 'fs';
import { join } from 'path';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // 启用 CORS（开发环境：Vite / Nest 分离）
  const isProduction = process.env.NODE_ENV === 'production';
  app.enableCors({
    origin: isProduction
      ? ['http://localhost:5173', 'http://localhost:3000']
      : [/^http:\/\/localhost:\d+$/, /^http:\/\/127\.0\.0\.1:\d+$/],
    credentials: true,
  });

  // 全局验证管道
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  // 设置 API 前缀
  app.setGlobalPrefix('api');

  // SPA 静态资源与前端路由 fallback：仅当 `client/dist` 存在时启用。
  // 这样 `npm run start`（或直接 `node dist/main`）不需要强依赖 NODE_ENV=production，
  // 刷新深层路由（例如 `/planning/projects/xxx`）也不会白屏/404。
  const clientDistDir = join(__dirname, '..', '..', 'client', 'dist');
  if (existsSync(clientDistDir)) {
    app.useStaticAssets(clientDistDir);

    const expressApp: any = app.getHttpAdapter().getInstance();
    expressApp.get('*', (req: any, res: any, next: any) => {
      // API 仍走 Nest 路由
      if (req.path?.startsWith('/api')) return next();

      // 资源文件（带扩展名）不要 fallback 到 index.html，
      // 避免 404 资源被错误返回 HTML，进而导致刷新白屏。
      if (typeof req.path === 'string' && req.path.includes('.')) return next();

      return res.sendFile(join(clientDistDir, 'index.html'));
    });
  }

  const port = process.env.PORT || 3000;
  await app.listen(port);

  console.log(`🚀 Application is running on: http://localhost:${port}/api`);
}

bootstrap();
