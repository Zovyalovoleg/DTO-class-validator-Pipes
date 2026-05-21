import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { TypeOrmModule } from '@nestjs/typeorm';
import { join } from 'path';
import { CategoriesModule } from './categories/categories.module';
import { ProductsModule } from './products/products.module';
import { Category } from './categories/category.entity';
import { Product } from './products/product.entity';

const usePostgres = Boolean(process.env.DB_HOST || process.env.DB_TYPE === 'postgres');
const databaseType = usePostgres ? 'postgres' : 'sqlite';
const databaseName = process.env.DB_NAME || 'shop';

const typeOrmConfig = {
  type: databaseType as 'postgres' | 'sqlite',
  database: usePostgres ? databaseName : `${databaseName}.sqlite`,
  ...(usePostgres
    ? {
        host: process.env.DB_HOST || 'db',
        port: Number(process.env.DB_PORT) || 5432,
        username: process.env.DB_USER || 'postgres',
        password: process.env.DB_PASS || 'postgres',
      }
    : {}),
  entities: [Category, Product],
  synchronize: true,
  autoLoadEntities: true,
};

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
      serveRoot: '/',
    }),
    TypeOrmModule.forRoot(typeOrmConfig),
    CategoriesModule,
    ProductsModule,
  ],
})
export class AppModule {}
