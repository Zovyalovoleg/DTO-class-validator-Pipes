import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DataSource } from 'typeorm';
import { AppModule } from './app.module';
import { Category } from './categories/category.entity';
import { Product } from './products/product.entity';

async function seedSampleData(dataSource: DataSource) {
  const categoryRepository = dataSource.getRepository(Category);
  const productRepository = dataSource.getRepository(Product);

  const categoriesCount = await categoryRepository.count();
  if (categoriesCount === 0) {
    const frontend = categoryRepository.create({
      name: 'Frontend Basics',
      description: 'HTML, CSS, responsive design and modern frontend workflows.',
    });
    const design = categoryRepository.create({
      name: 'UI/UX Design',
      description: 'Visual design, interaction patterns, user research and prototyping.',
    });
    const javascript = categoryRepository.create({
      name: 'JavaScript Advanced',
      description: 'Modern JavaScript, architecture, and real-world application patterns.',
    });

    await categoryRepository.save([frontend, design, javascript]);

    await productRepository.save([
      productRepository.create({
        name: 'Responsive Web Interface',
        description: 'Learn to build responsive layouts and polished UI components.',
        price: 49.99,
        category: frontend,
      }),
      productRepository.create({
        name: 'Design System Fundamentals',
        description: 'Create reusable UI systems with visual consistency and accessibility.',
        price: 69.99,
        category: design,
      }),
      productRepository.create({
        name: 'JavaScript Patterns',
        description: 'Master JS patterns, asynchronous code and performance optimizations.',
        price: 79.99,
        category: javascript,
      }),
    ]);
  }
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  const dataSource = app.get(DataSource);
  await seedSampleData(dataSource);

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Application is running on: http://localhost:${port}`);
}

bootstrap();
