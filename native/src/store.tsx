import React, {createContext, useCallback, useContext, useEffect, useMemo, useRef, useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {DEFAULT_SOUNDS, normalizeSoundSettings, setSoundSettings, SoundSettings} from '../SoundFX';
import type {Session} from '../logic';
import {clampSeries, clockTime, normalizeRest, removeSession, setSkipped, snapshotSession, sortSessions, upsertSession, workoutProgress} from '../logic';
import {EXERCISES, Exercise, Persona, Treino} from './data';
import type {ExVideo} from './video';

export type Override = {peso: string; series: number; reps: number};
export type Store = {
  persona: Persona;
  restExercise: number;
  restSet: number;
  sets: Record<string, Record<string, boolean[]>>;
  /** Exercícios que a pessoa disse "não vou fazer" hoje, por dia e treino (mesma chave de `sets`). */
  skipped: Record<string, string[]>;
  /** Em qual exercício a pessoa parou hoje (por dia e treino): ao voltar do player de música, ela continua de onde estava. */
  pos: Record<string, number>;
  override: Record<string, Override>;
  sessions: Session[];
  notifyUpdates: boolean;
  keepAwake: boolean;
  notifyWorkout: boolean;
  /** Voz do treino (fala exercício, série e descanso). Desligada por padrão. */
  voice: boolean;
  /** Vídeo próprio de cada exercício (cópia dentro do app). Fica só neste celular: não entra no backup. */
  videos: Record<string, ExVideo>;
  sounds: SoundSettings;
};

export const STORAGE = 'modo-treino-native-v1';
const INITIAL: Store = {
  persona: 'vinho', restExercise: 60, restSet: 0, sets: {}, skipped: {}, pos: {}, override: {}, sessions: [],
  notifyUpdates: true, keepAwake: false, notifyWorkout: true, voice: false, videos: {}, sounds: {...DEFAULT_SOUNDS},
};

export const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

type Ctx = {
  state: Store;
  loaded: boolean;
  update: (f: (prev: Store) => Store) => void;
  conf: (e: Exercise) => Override;
  total: (e: Exercise) => number;
  done: (e: Exercise) => boolean[];
  skipped: (e: Exercise) => boolean;
  setSkipped: (e: Exercise, on: boolean) => void;
  pos: (t: Treino) => number | undefined;
  setPos: (t: Treino, i: number) => void;
  progress: (t: Treino) => ReturnType<typeof workoutProgress>;
  setDone: (e: Exercise, next: boolean[]) => void;
  saveOverride: (e: Exercise, o: Override) => void;
  /** Salva o treino de hoje no histórico; se ele já foi salvo hoje, o registro é atualizado (`updated`). */
  finishWorkout: (t: Treino) => {ok: true; session: Session; updated: boolean} | {ok: false; reason: 'empty'};
  deleteSession: (x: Session) => void;
  resetToday: (t: Treino) => void;
};

/** Histórico salvo: só registros com data e treino válidos, em ordem cronológica (recordes e sequência dependem dela). */
function loadSessions(v: unknown): Session[] {
  if (!Array.isArray(v)) return [];
  return sortSessions(v.filter((x): x is Session => !!x && typeof x === 'object' && /^\d{4}-\d{2}-\d{2}$/.test(String((x as Session).date)) && ((x as Session).treino === 'A' || (x as Session).treino === 'B')));
}

const AppContext = createContext<Ctx | null>(null);

export function AppProvider({children}: {children: React.ReactNode}) {
  const [state, setState] = useState<Store>(INITIAL);
  const [loaded, setLoaded] = useState(false);
  const ref = useRef(state);
  ref.current = state;

  useEffect(() => {
    AsyncStorage.getItem(STORAGE).then((v) => {
      if (!v) return;
      try {
        const j = JSON.parse(v);
        setState({...INITIAL, ...j, ...normalizeRest(j), persona: j.persona === 'loira' ? 'loira' : 'vinho', sounds: normalizeSoundSettings(j.sounds), voice: j.voice === true, skipped: j.skipped && typeof j.skipped === 'object' ? j.skipped : {}, pos: j.pos && typeof j.pos === 'object' ? j.pos : {}, videos: j.videos && typeof j.videos === 'object' ? j.videos : {}, sessions: loadSessions(j.sessions)});
      } catch { /* dados antigos corrompidos: começa do zero sem travar */ }
    }).catch(() => {}).finally(() => setLoaded(true));
  }, []);
  useEffect(() => { if (loaded) AsyncStorage.setItem(STORAGE, JSON.stringify(state)).catch(() => {}); }, [state, loaded]);
  useEffect(() => { setSoundSettings(state.sounds || DEFAULT_SOUNDS); }, [state.sounds]);

  const update = useCallback((f: (prev: Store) => Store) => setState(f), []);
  const conf = useCallback((e: Exercise): Override => ref.current.override[e.id] || {peso: e.peso, series: e.series, reps: e.reps}, []);
  const total = useCallback((e: Exercise) => clampSeries(ref.current.override[e.id]?.series || e.series), []);
  const done = useCallback((e: Exercise) => ref.current.sets[`${todayKey()}:${e.treino}`]?.[e.id] || [], []);
  const skipped = useCallback((e: Exercise) => (ref.current.skipped[`${todayKey()}:${e.treino}`] || []).includes(e.id), []);

  const value = useMemo<Ctx>(() => {
    const progress = (t: Treino) => workoutProgress({exercises: EXERCISES, treino: t, getConf: conf, getDone: done, getSkipped: skipped});
    return {
      state, loaded, update, conf, total, done, skipped, progress,
      pos: (t) => ref.current.pos[`${todayKey()}:${t}`],
      setPos: (t, i) => setState((s) => (s.pos[`${todayKey()}:${t}`] === i ? s : {...s, pos: {...s.pos, [`${todayKey()}:${t}`]: i}})),
      setSkipped: (e, on) => setState((s) => { const key = `${todayKey()}:${e.treino}`; return {...s, skipped: {...s.skipped, [key]: setSkipped(s.skipped[key], e.id, on)}}; }),
      setDone: (e, next) => {
        const key = `${todayKey()}:${e.treino}`;
        setState((s) => ({...s, sets: {...s.sets, [key]: {...(s.sets[key] || {}), [e.id]: next}}}));
      },
      saveOverride: (e, o) => setState((s) => ({...s, override: {...s.override, [e.id]: o}})),
      finishWorkout: (t) => {
        const p = progress(t);
        if (p.sets < 1) return {ok: false, reason: 'empty'};
        const session = snapshotSession({exercises: EXERCISES, treino: t, date: todayKey(), time: clockTime(new Date()), getConf: conf, getDone: done, getSkipped: skipped});
        const updated = ref.current.sessions.some((x) => x.date === session.date && x.treino === t);
        setState((s) => ({...s, sessions: upsertSession(s.sessions, session).sessions}));
        return {ok: true, session, updated};
      },
      deleteSession: (x) => setState((s) => ({...s, sessions: removeSession(s.sessions, x.date, x.treino, x.time)})),
      resetToday: (t) => setState((s) => { const sets = {...s.sets}; const sk = {...s.skipped}; const ps = {...s.pos}; delete sets[`${todayKey()}:${t}`]; delete sk[`${todayKey()}:${t}`]; delete ps[`${todayKey()}:${t}`]; return {...s, sets, skipped: sk, pos: ps}; }),
    };
    // state muda → recalcula; conf/done leem o ref já atualizado
  }, [state, loaded, update, conf, total, done, skipped]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const v = useContext(AppContext);
  if (!v) throw new Error('AppProvider ausente');
  return v;
}
