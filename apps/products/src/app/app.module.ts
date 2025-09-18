import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsModule } from '../products/products.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'appuser',
      password: 'supersecret',
      database: 'products_db',
      autoLoadEntities: true,
      synchronize: true,
      logging: true,
    }),
    ProductsModule,
  ],
})
export class AppModule {}
