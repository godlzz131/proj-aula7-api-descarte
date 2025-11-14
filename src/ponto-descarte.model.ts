// src/ponto-descarte.model.ts
import * as mongoose from 'mongoose';

export const PontoDescarteSchema = new mongoose.Schema({
  nome_local: { type: String, required: true },
  bairro: { type: String, required: true },
  tipo_local: { type: String, required: true }, // "público" ou "privado"
  categoria_residuos: [{ type: String, required: true }], // Um array de strings
  geolocalizacao: {
    lat: { type: Number, required: true },
    long: { type: Number, required: true },
  },
});

// Esta é a "Interface" que o TypeScript usará
export interface PontoDescarte extends mongoose.Document {
  id: string;
  nome_local: string;
  bairro: string;
  tipo_local: string;
  categoria_residuos: string[];
  geolocalizacao: { lat: number; long: number };
}