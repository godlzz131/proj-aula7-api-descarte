import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PontoDescarte } from '../ponto-descarte.model';
import { RegistroDescarte } from '../registro-descarte.model';

@Injectable()
export class DescarteService {

  constructor(
    @InjectModel('PontoDescarte')
    private readonly pontoModel: Model<PontoDescarte>,
    @InjectModel('RegistroDescarte')
    private readonly registroModel: Model<RegistroDescarte>,
  ) {}
async createPonto(pontoData: PontoDescarte) {
  const novoPonto = new this.pontoModel({
    nome_local: pontoData.nome_local,
    bairro: pontoData.bairro,
    tipo_local: pontoData.tipo_local,
    categoria_residuos: pontoData.categoria_residuos,
    geolocalizacao: pontoData.geolocalizacao,
  });
  const result = await novoPonto.save(); // Salva no banco
  return result.id as string;
}
async createRegistro(registroData: RegistroDescarte) {
  const pontoExiste = await this.pontoModel.findById(registroData.id_ponto_descarte);
  if (!pontoExiste) {
    throw new NotFoundException('Ponto de descarte não encontrado.');
  }

  const novoRegistro = new this.registroModel({
    nome_usuario: registroData.nome_usuario,
    id_ponto_descarte: registroData.id_ponto_descarte,
    tipo_residuo: registroData.tipo_residuo,
  });
  const result = await novoRegistro.save();
  return result.id as string;
}
async getRegistros(filtros: any) {

  const registros = await this.registroModel.find(filtros).exec();

  return registros.map(reg => ({
    id: reg.id,
    nome_usuario: reg.nome_usuario,
    id_ponto_descarte: reg.id_ponto_descarte,
    tipo_residuo: reg.tipo_residuo,
    data: reg.data,
  }));
}

async getRelatorio() {
  const totalPontos = await this.pontoModel.countDocuments().exec();

  
  const usuariosUnicos = await this.registroModel.distinct('nome_usuario').exec();
  const totalUsuarios = usuariosUnicos.length;

  const dataInicio30d = new Date();
  dataInicio30d.setDate(dataInicio30d.getDate() - 30);

  const totalRegistros30d = await this.registroModel.countDocuments({ 
    data: { $gte: dataInicio30d } 
  }).exec();

  const mediaDiaria = totalRegistros30d / 30;


  const localMaisRegistros = "Cálculo avançado (Aggregation) não implementado";
  const tipoMaisDescartado = "Cálculo avançado (Aggregation) não implementado";
  const percentualCrescimento = "Cálculo avançado (Aggregation) não implementado";

  return {
    local_descarte_mais_registros: localMaisRegistros,
    tipo_residuo_mais_descartado: tipoMaisDescartado,
    media_descartes_ultimos_30_dias: mediaDiaria.toFixed(2),
    total_usuarios_sistema: totalUsuarios,
    total_pontos_descarte: totalPontos,
    percentual_crescimento_vs_mes_anterior: percentualCrescimento,
  };
}
}