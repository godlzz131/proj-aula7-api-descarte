import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DescarteController } from './descarte.controller';
import { DescarteService } from './descarte.service';

import { PontoDescarteSchema } from '../ponto-descarte.model';
import { RegistroDescarteSchema } from '../registro-descarte.model';

@Module({
  imports: [
  
    MongooseModule.forFeature([
      { name: 'PontoDescarte', schema: PontoDescarteSchema },
      { name: 'RegistroDescarte', schema: RegistroDescarteSchema },
    ]),
  ],
  controllers: [DescarteController],
  providers: [DescarteService],
})
export class DescarteModule {}