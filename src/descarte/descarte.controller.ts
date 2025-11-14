import { Body, Controller, Post, Get, Query } from '@nestjs/common';
import { DescarteService } from './descarte.service';

@Controller('descarte')
export class DescarteController {
  constructor(private readonly descarteService: DescarteService) {}

  @Post('pontos')
  async addPontoDescarte(@Body() pontoData: any) {
    const generatedId = await this.descarteService.createPonto(pontoData);
    return { id: generatedId };
  }
  @Post('registros')
async addRegistroDescarte(@Body() registroData: any) {
  const generatedId = await this.descarteService.createRegistro(registroData);
  return { id: generatedId };
}
@Get('registros')
async getRegistros(@Query() filtros: any) {
  return this.descarteService.getRegistros(filtros);
}
@Get('relatorio')
async getRelatorioEstatisticas() {
  return this.descarteService.getRelatorio();
}
}