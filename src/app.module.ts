import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose'; 

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DescarteModule } from './descarte/descarte.module';


@Module({
  imports: [
    MongooseModule.forRoot('mongodb+srv://UsuarioAdm:WPEEjIMHtpinSUuU@cluster0.ehzbzzg.mongodb.net/?appName=Cluster0'),
    DescarteModule,
    
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}