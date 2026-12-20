import type {ImageSourcePropType} from 'react-native';
import raw from '../exercises.json';

export type Persona = 'vinho' | 'loira';
export type Treino = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
export const TREINOS: Treino[] = ['A', 'B', 'C', 'D', 'E', 'F'];
/** A e B são os treinos de braço de sempre; C a F, os quatro da semana (segunda, terça, quinta e sexta). */
export const SEMANA: Treino[] = ['C', 'D', 'E', 'F'];
export const BRACO: Treino[] = ['A', 'B'];
export type Exercise = {
  id: string; treino: Treino; grupo: string; nome: string; peso: string; series: number; reps: number;
  imagem: string | null; imagemAlternativa: string | null; nota: string; orientacao: string; codigo: string;
  /** Código do catálogo (H01, W01…) e faixa de repetições da proposta. */
  catalogo?: string; faixa?: string;
};

export const EXERCISES = raw as Exercise[];

// Cada nome de arquivo é uma chave técnica herdada das ilustrações; "loira" é só o id do arquivo da Camila Camomila (a ruivinha).
const FILES: Record<string, ImageSourcePropType> = {
  'abdominal_curto_loira.png': require('../assets/exercicios/abdominal_curto_loira.jpg'),
  'agachamento_goblet_loira.png': require('../assets/exercicios/agachamento_goblet_loira.jpg'),
  'alcance_halter_chao_loira.png': require('../assets/exercicios/alcance_halter_chao_loira.jpg'),
  'alta_loira.png': require('../assets/exercicios/alta_loira.jpg'),
  'alta_vinho.png': require('../assets/exercicios/alta_vinho.jpg'),
  'barra_w_loira.png': require('../assets/exercicios/barra_w_loira.jpg'),
  'barra_w_vinho.png': require('../assets/exercicios/barra_w_vinho.jpg'),
  'coice_triceps_loira.png': require('../assets/exercicios/coice_triceps_loira.jpg'),
  'concentrada_loira.png': require('../assets/exercicios/concentrada_loira.jpg'),
  'concentrada_vinho.png': require('../assets/exercicios/concentrada_vinho.jpg'),
  'crucifixo_loira.png': require('../assets/exercicios/crucifixo_loira.jpg'),
  'crucifixo_vinho.png': require('../assets/exercicios/crucifixo_vinho.jpg'),
  'dead_bug_loira.png': require('../assets/exercicios/dead_bug_loira.jpg'),
  'desenvolvimento_pe_loira.png': require('../assets/exercicios/desenvolvimento_pe_loira.jpg'),
  'encolhimento_barra_loira.png': require('../assets/exercicios/encolhimento_barra_loira.jpg'),
  'encolhimento_barra_vinho.png': require('../assets/exercicios/encolhimento_barra_vinho.jpg'),
  'frontal_loira.png': require('../assets/exercicios/frontal_loira.jpg'),
  'frontal_vinho.png': require('../assets/exercicios/frontal_vinho.jpg'),
  'lateral_loira.png': require('../assets/exercicios/lateral_loira.jpg'),
  'lateral_vinho.png': require('../assets/exercicios/lateral_vinho.jpg'),
  'marcha_parada_loira.png': require('../assets/exercicios/marcha_parada_loira.jpg'),
  'martelo_frente_loira.png': require('../assets/exercicios/martelo_frente_loira.jpg'),
  'martelo_frente_vinho.png': require('../assets/exercicios/martelo_frente_vinho.jpg'),
  'martelo_loira.png': require('../assets/exercicios/martelo_loira.jpg'),
  'martelo_vinho.png': require('../assets/exercicios/martelo_vinho.jpg'),
  'ponte_gluteo_loira.png': require('../assets/exercicios/ponte_gluteo_loira.jpg'),
  'pullover_loira.png': require('../assets/exercicios/pullover_loira.jpg'),
  'pullover_vinho.png': require('../assets/exercicios/pullover_vinho.jpg'),
  'remada_curvada_barra_loira.png': require('../assets/exercicios/remada_curvada_barra_loira.jpg'),
  'remada_supinada_w_loira.png': require('../assets/exercicios/remada_supinada_w_loira.jpg'),
  'rosca_inversa_barra_loira.png': require('../assets/exercicios/rosca_inversa_barra_loira.jpg'),
  'scott_loira.png': require('../assets/exercicios/scott_loira.jpg'),
  'scott_vinho.png': require('../assets/exercicios/scott_vinho.jpg'),
  'supino_loira.png': require('../assets/exercicios/supino_loira.jpg'),
  'supino_unilateral_chao_loira.png': require('../assets/exercicios/supino_unilateral_chao_loira.jpg'),
  'supino_vinho.png': require('../assets/exercicios/supino_vinho.jpg'),
  'terra_romeno_loira.png': require('../assets/exercicios/terra_romeno_loira.jpg'),
  'triceps_frances_loira.png': require('../assets/exercicios/triceps_frances_loira.jpg'),
  'triceps_frances_unilateral_loira.png': require('../assets/exercicios/triceps_frances_unilateral_loira.jpg'),
  'triceps_testa_chao_loira.png': require('../assets/exercicios/triceps_testa_chao_loira.jpg'),
  'unilateral_loira.png': require('../assets/exercicios/unilateral_loira.jpg'),
  'unilateral_vinho.png': require('../assets/exercicios/unilateral_vinho.jpg'),
};


/** Proporção (largura ÷ altura) de cada ilustração: o quadro rosa toma exatamente essa forma, sem faixas vazias. */
const RATIO: Record<string, number> = {
  'abdominal_curto_loira.png': 1.0000,
  'agachamento_goblet_loira.png': 0.6667,
  'alcance_halter_chao_loira.png': 1.0000,
  'alta_loira.png': 1.0000,
  'alta_vinho.png': 0.7500,
  'barra_w_loira.png': 1.0000,
  'barra_w_vinho.png': 0.7500,
  'coice_triceps_loira.png': 0.6667,
  'concentrada_loira.png': 0.7500,
  'concentrada_vinho.png': 0.7500,
  'crucifixo_loira.png': 1.0000,
  'crucifixo_vinho.png': 0.6667,
  'dead_bug_loira.png': 1.0000,
  'desenvolvimento_pe_loira.png': 0.6667,
  'encolhimento_barra_loira.png': 1.0000,
  'encolhimento_barra_vinho.png': 0.7500,
  'frontal_loira.png': 1.0000,
  'frontal_vinho.png': 0.7500,
  'lateral_loira.png': 1.0000,
  'lateral_vinho.png': 0.6667,
  'marcha_parada_loira.png': 0.6667,
  'martelo_frente_loira.png': 1.0000,
  'martelo_frente_vinho.png': 0.7500,
  'martelo_loira.png': 0.7512,
  'martelo_vinho.png': 0.7500,
  'ponte_gluteo_loira.png': 1.0000,
  'pullover_loira.png': 1.0000,
  'pullover_vinho.png': 0.6667,
  'remada_curvada_barra_loira.png': 0.6667,
  'remada_supinada_w_loira.png': 0.6667,
  'rosca_inversa_barra_loira.png': 0.6667,
  'scott_loira.png': 1.0000,
  'scott_vinho.png': 0.7500,
  'supino_loira.png': 1.0000,
  'supino_unilateral_chao_loira.png': 1.0000,
  'supino_vinho.png': 0.7500,
  'terra_romeno_loira.png': 0.6667,
  'triceps_frances_loira.png': 0.6667,
  'triceps_frances_unilateral_loira.png': 0.6667,
  'triceps_testa_chao_loira.png': 1.0000,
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

/**
 * Escolhe a ilustração certa e diz com honestidade quando ela é de outro personagem ou apenas capa decorativa.
 * `imagem` é a arte do Josperd e `imagemAlternativa` a da Camila; qualquer uma pode faltar.
 */
export function imageInfo(e: Exercise, persona: Persona): ImageInfo {
  const jos = e.imagem, cam = e.imagemAlternativa;
  if (!jos && !cam) return {image: file('lateral_vinho.png'), ratio: fileRatio('lateral_vinho.png'), frame: FRAME_BLUE, status: 'missing', label: 'SEM IMAGEM DO EXERCÍCIO', note: 'Imagem do movimento ainda não feita. Josperd aparece apenas como capa.'};
  const art = (path: string, f: string) => ({image: asset(path), ratio: fileRatio(base(path)), frame: f});
  if (persona === 'loira') {
    return cam
      ? {...art(cam, FRAME_PINK), status: 'ok', label: 'CAMILA CAMOMILA', note: 'Ilustração da Camila'}
      : {...art(jos as string, FRAME_BLUE), status: 'fallback', label: 'CAMILA SEM IMAGEM', note: 'Ilustração da Camila indisponível — exibindo Josperd.'};
  }
  return jos
    ? {...art(jos, FRAME_BLUE), status: 'ok', label: 'JOSPERD', note: 'Ilustração de Josperd'}
    : {...art(cam as string, FRAME_PINK), status: 'fallback', label: 'JOSPERD SEM IMAGEM', note: 'Ilustração do Josperd indisponível — exibindo a Camila.'};
}

export const personaName = (p: Persona) => (p === 'loira' ? 'Camila Camomila, a ruivinha' : 'Josperd');
export const personaShort = (p: Persona) => (p === 'loira' ? 'Camila' : 'Josperd');
const TITULOS: Record<Treino, string> = {
  A: 'Bíceps, costas e trapézio', B: 'Bíceps, peito e ombro',
  C: 'Peito, tríceps, ombros e abdômen', D: 'Costas, bíceps, trapézio e pernas', E: 'Ombros, peito, tríceps e abdômen', F: 'Posteriores, costas, bíceps e escápulas',
};
export const treinoTitle = (t: Treino) => TITULOS[t] || '';
/** Dia da semana de cada treino da semana (0 = domingo): segunda C, terça D, quinta E, sexta F. Os de braço não têm dia fixo. */
export const TREINO_DIA: Partial<Record<Treino, number>> = {C: 1, D: 2, E: 4, F: 5};
const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
/** "segunda", "terça"… ou "braço" para A e B. */
export const treinoDia = (t: Treino) => (TREINO_DIA[t] == null ? 'braço' : DIAS[TREINO_DIA[t] as number]);
/** O treino marcado para hoje, ou null em dia livre. */
export const treinoDeHoje = (d = new Date()): Treino | null => SEMANA.find((t) => TREINO_DIA[t] === d.getDay()) || null;
/** O treino de hoje ou, em dia livre, o próximo da semana. */
export const proximoTreino = (d = new Date()): Treino => {
  for (let k = 0; k < 7; k++) { const t = SEMANA.find((x) => TREINO_DIA[x] === (d.getDay() + k) % 7); if (t) return t; }
  return 'C';
};
/** Capa do treino: a primeira arte do personagem escolhido entre os exercícios do treino. */
export const capaDoTreino = (t: Treino, persona: Persona): ImageInfo => {
  const list = EXERCISES.filter((e) => e.treino === t).map((e) => imageInfo(e, persona));
  return list.find((x) => x.status === 'ok') || list.find((x) => x.status !== 'missing') || list[0];
};
export const isTreino = (v: unknown): v is Treino => typeof v === 'string' && (TREINOS as string[]).includes(v);

/** Bandeira (emoji) a partir do código ISO de 2 letras do país. */
export const flag = (cc?: string) => (cc && /^[A-Za-z]{2}$/.test(cc) ? String.fromCodePoint(...[...cc.toUpperCase()].map((c) => 127397 + c.charCodeAt(0))) : '🌐');
