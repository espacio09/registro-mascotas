import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OwnersModule } from './owners/owners.module';
import { PetsModule } from './pets/pets.module';
import { VetsModule } from './vets/vets.module';
import { AppointmentsModule } from './appointments/appointments.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST ?? '127.0.0.1',
      port: Number(process.env.DB_PORT ?? 5432),
      username: process.env.DB_USER ?? 'minniedb',
      password: process.env.DB_PASSWORD ?? 'mariposa',
      database: process.env.DB_NAME ?? 'minniedb',
      autoLoadEntities: true,
      synchronize: false,
      logging: true,
    }),
    PetsModule,
    OwnersModule,
    VetsModule,
    AppointmentsModule,
  ],
})
export class AppModule {}
