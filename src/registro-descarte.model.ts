// src/registro-descarte.model.ts
import * as mongoose from 'mongoose';

export const RegistroDescarteSchema = new mongoose.Schema({
  nome_usuario: { type: String, required: true },
  id_ponto_descarte: { type: String, required: true }, // O ID do PontoDescarte
  tipo_residuo: { type: String, required: true }, // "plástico", "papel", etc.
  data: { type: Date, default: Date.now }, // Define a data automaticamente
});

// A Interface para o TypeScript
export interface RegistroDescarte extends mongoose.Document {
  id: string;
  nome_usuario: string;
  id_ponto_descarte: string;
  tipo_residuo: string;
  data: Date;
}