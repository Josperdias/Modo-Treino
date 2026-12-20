import type {ImageSourcePropType} from 'react-native';
import raw from '../exercises.json';

export type Persona = 'vinho' | 'loira';
export type Treino = 'A' | 'B';
export type Exercise = {
  id: string; treino: Treino; grupo: string; nome: string; peso: string; series: number; reps: number;
  imagem: string | null; imagemAlternativa: string | null; nota: string; orientacao: string; codigo: string;
};

export const EXERCISES = raw as Exercise[];

// Cada nome de arquivo é uma chave técnica herdada das ilustrações; "loira" é só o id do arquivo da Camila Camomila (a ruivinha).
const FILES: Record<string, ImageSourcePropType> = {
  'alta_loira.png': require('../assets/exercicios/alta_loira.jpg'),
  'alta_vinho.png': require('../assets/exercicios/alta_vinho.jpg'),
  'barra_w_loira.png': require('../assets/exercicios/barra_w_loira.jpg'),
  'barra_w_vinho.png': require('../assets/exercicios/barra_w_vinho.jpg'),
  'concentrada_loira.png': require('../assets/exercicios/concentrada_loira.jpg'),
  'concentrada_vinho.png': require('../assets/exercicios/concentrada_vinho.jpg'),
  'crucifixo_loira.png': require('../assets/exercicios/crucifixo_loira.jpg'),
  'crucifixo_vinho.png': require('../assets/exercicios/crucifixo_vinho.jpg'),
  'encolhimento_barra_loira.png': require('../assets/exercicios/encolhimento_barra_loira.jpg'),
  'encolhimento_barra_vinho.png': require('../assets/exercicios/encolhimento_barra_vinho.jpg'),
  'frontal_loira.png': require('../assets/exercicios/frontal_loira.jpg'),
  'frontal_vinho.png': require('../assets/exercicios/frontal_vinho.jpg'),
  'lateral_loira.png': require('../assets/exercicios/lateral_loira.jpg'),
  'lateral_vinho.png': require('../assets/exercicios/lateral_vinho.jpg'),
  'martelo_frente_loira.png': require('../assets/exercicios/martelo_frente_loira.jpg'),
  'martelo_frente_vinho.png': require('../assets/exercicios/martelo_frente_vinho.jpg'),
  'martelo_loira.png': require('../assets/exercicios/martelo_loira.jpg'),
  'martelo_vinho.png': require('../assets/exercicios/martelo_vinho.jpg'),
  'pullover_loira.png': require('../assets/exercicios/pullover_loira.jpg'),
  'pullover_vinho.png': require('../assets/exercicios/pullover_vinho.jpg'),
  'scott_loira.png': require('../assets/exercicios/scott_loira.jpg'),
  'scott_vinho.png': require('../assets/exercicios/scott_vinho.jpg'),
  'supino_loira.png': require('../assets/exercicios/supino_loira.jpg'),
  'supino_vinho.png': require('../assets/exercicios/supino_vinho.jpg'),
  'unilateral_loira.png': require('../assets/exercicios/unilateral_loira.jpg'),
  'unilateral_vinho.png': require('../assets/exercicios/unilateral_vinho.jpg'),
};


/** Proporção (largura ÷ altura) de cada ilustração: o quadro rosa toma exatamente essa forma, sem faixas vazias. */
const RATIO: Record<string, number> = {
  'alta_loira.png': 1.0000,
  'alta_vinho.png': 0.7500,
  'barra_w_loira.png': 1.0000,
  'barra_w_vinho.png': 0.7500,
  'concentrada_loira.png': 0.7500,
  'concentrada_vinho.png': 0.7500,
  'crucifixo_loira.png': 1.0000,
  'crucifixo_vinho.png': 0.6667,
  'encolhimento_barra_loira.png': 1.0000,
  'encolhimento_barra_vinho.png': 0.7500,
  'frontal_loira.png': 1.0000,
  'frontal_vinho.png': 0.7500,
  'lateral_loira.png': 1.0000,
  'lateral_vinho.png': 0.6667,
  'martelo_frente_loira.png': 1.0000,
  'martelo_frente_vinho.png': 0.7500,
  'martelo_loira.png': 0.7512,
  'martelo_vinho.png': 0.7500,
  'pullover_loira.png': 1.0000,
  'pullover_vinho.png': 0.6667,
  'scott_loira.png': 1.0000,
  'scott_vinho.png': 0.7500,
  'supino_loira.png': 1.0000,
  'supino_vinho.png': 0.7500,
  'unilateral_loira.png': 1.0000,
  'unilateral_vinho.png': 0.7500,
};

export const file = (name: string): ImageSourcePropType => FILES[name] || FILES['lateral_vinho.png'];
export const fileRatio = (name: string): number => RATIO[name] || RATIO['lateral_vinho.png'];
/** Cor do quadro: rosa para a arte da Camila, azul para a do Josperd (inclusive quando ele aparece no lugar dela). */
export const FRAME_PINK = '#E9A0BF';
export const FRAME_BLUE = '#B4CDF6';
export const frameColor = (name: string): string => (/_loira\.png$/.test(name) ? FRAME_PINK : FRAME_BLUE);
const base = (path: string | null) => path?.split('/').at(-1) || '';
const asset = (path: string | null) => file(base(path));

export type ImageStatus = 'ok' | 'fallback' | 'missing';
export type ImageInfo = {image: ImageSourcePropType; ratio: number; frame: string; status: ImageStatus; label: string; note: string};

/** Escolhe a ilustração certa e diz com honestidade quando ela é um substituto ou apenas capa decorativa. */
export function imageInfo(e: Exercise, persona: Persona): ImageInfo {
  if (!e.imagem) return {image: file('lateral_vinho.png'), ratio: fileRatio('lateral_vinho.png'), frame: FRAME_BLUE, status: 'missing', label: 'SEM IMAGEM DO EXERCÍCIO', note: 'Imagem do movimento indisponível. Josperd aparece apenas como capa.'};
  if (persona === 'loira') {
    return e.imagemAlternativa
      ? {image: asset(e.imagemAlternativa), ratio: fileRatio(base(e.imagemAlternativa)), frame: frameColor(base(e.imagemAlternativa)), status: 'ok', label: 'CAMILA CAMOMILA', note: 'Ilustração da Camila'}
      : {image: asset(e.imagem), ratio: fileRatio(base(e.imagem)), frame: FRAME_BLUE, status: 'fallback', label: 'CAMILA SEM IMAGEM', note: 'Ilustração da Camila indisponível — exibindo Josperd.'};
  }
  return {image: asset(e.imagem), ratio: fileRatio(base(e.imagem)), frame: FRAME_BLUE, status: 'ok', label: 'JOSPERD', note: 'Ilustração de Josperd'};
}

export const personaName = (p: Persona) => (p === 'loira' ? 'Camila Camomila, a ruivinha' : 'Josperd');
export const personaShort = (p: Persona) => (p === 'loira' ? 'Camila' : 'Josperd');
export const treinoTitle = (t: Treino) => (t === 'A' ? 'Bíceps, costas e trapézio' : 'Bíceps, peito e ombro');

/** Bandeira (emoji) a partir do código ISO de 2 letras do país. */
export const flag = (cc?: string) => (cc && /^[A-Za-z]{2}$/.test(cc) ? String.fromCodePoint(...[...cc.toUpperCase()].map((c) => 127397 + c.charCodeAt(0))) : '🌐');
