import React, {useState} from 'react';
import {Alert, ScrollView, StyleSheet, View} from 'react-native';
import {Text} from '../text';
import Animated, {FadeInDown, LinearTransition, ZoomIn} from 'react-native-reanimated';
import {annotateRecords, personalBests, sortSessions, streak as streakDays, totalVolume, type Session} from '../../logic';
import {todayKey, useApp} from '../store';
import {shareCsv} from '../backup';
import {Btn, Card, Confirm, CountUp, Icon, Kicker, Pattern, Press, useToast} from '../ui';
import {C, INK, R, T, TREINO_TONE} from '../theme';

const dayKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const LETTERS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const fmtKg = (n: number) => Number(n || 0).toLocaleString('pt-BR', {maximumFractionDigits: 1});
const dateBR = (d: string) => d.split('-').reverse().join('/');
/** Linha de resumo do registro: sem "· ·" quando a hora não foi gravada (registros antigos ou importados). */
export const sessionLine = (x: Session) => [dateBR(x.date), x.time, `${x.sets} séries`, x.volume ? `${fmtKg(x.volume)} kg` : ''].filter(Boolean).join(' · ');

export default function ProgressScreen({onTrain}: {onTrain: () => void}) {
  const {state, deleteSession} = useApp();
  const toast = useToast();
  const [open, setOpen] = useState<number | null>(null);
  const [askDelete, setAskDelete] = useState<Session | null>(null);
  const s = sortSessions(state.sessions);   // recordes e sequência contam na ordem do calendário
  const records = annotateRecords(s);
  const bests = Object.entries(personalBests(s)).sort((a, b) => b[1].peso - a[1].peso);
  const volume = totalVolume(s);
  const stats: [number, string][] = [[s.length, 'Treinos'], [s.reduce((a, x) => a + x.sets, 0), 'Séries feitas'], [streakDays(s, todayKey()), 'Dias seguidos']];
  const trained = new Set(s.map((x) => x.date));
  const week = Array.from({length: 7}, (_, k) => { const d = new Date(); d.setDate(d.getDate() - (6 - k)); return {key: dayKey(d), letter: LETTERS[d.getDay()], today: k === 6}; });
  return (
    <ScrollView contentContainerStyle={P.scroll} showsVerticalScrollIndicator={false}>
      <Animated.View entering={FadeInDown.duration(360)}>
        <Kicker>Arquivo pessoal</Kicker>
        <Text style={[T.h1, {marginTop: 4}]}>Seu histórico.</Text>
        <View style={P.stats}>
          {stats.map(([n, label]) => (
            <View key={label} style={{flex: 1}}><Card offset={3} style={{paddingVertical: 14, paddingHorizontal: 6, alignItems: 'center'}}><CountUp value={n} style={P.statBig} /><Text style={P.statLabel} numberOfLines={1} adjustsFontSizeToFit>{label}</Text></Card></View>
          ))}
        </View>
        <Card color={C.sky} offset={4} outer={{marginTop: 18}} pattern={<Pattern kind="dots" opacity={0.1} size={14} />}>
          <Text style={P.weekTitle} accessibilityLabel="Últimos 7 dias">ÚLTIMOS 7 DIAS</Text>
          <View style={P.weekRow}>
            {week.map((d, i) => {
              const on = trained.has(d.key);
              return (
                <Animated.View key={d.key} entering={ZoomIn.delay(250 + i * 70).springify().damping(12)} style={{alignItems: 'center', gap: 6}}>
                  <View style={[P.dot, on && P.dotOn, d.today && P.dotToday]}>{on && <Icon name="checkmark" size={18} color={C.ink} />}</View>
                  <Text style={[P.dayLetter, d.today && {color: C.ink}]}>{d.letter}</Text>
                </Animated.View>
              );
            })}
          </View>
        </Card>
      </Animated.View>

      {(bests.length > 0 || volume > 0) && (
        <Animated.View entering={FadeInDown.delay(80).duration(360)}>
          <Card color={C.ink} offset={5} shadowColor={C.yellow} outer={{marginTop: 20}} style={P.records}>
            <Pattern kind="grid" color="#FFFFFF" opacity={0.06} size={22} />
            <Kicker color="rgba(255,255,255,.6)">Seus números</Kicker>
            <Text style={P.recTitle}>Cargas e recordes</Text>
            {volume > 0 && <Text style={P.vol}>{fmtKg(volume)} kg <Text style={P.volSub}>de volume total</Text></Text>}
            {bests.map(([id, r]) => (
              <View key={id} style={P.recRow}><Text style={P.recName}>{r.nome}</Text><Text style={P.recKg}>{fmtKg(r.peso)} kg</Text></View>
            ))}
            <Text style={P.recNote}>Maior carga registrada por exercício. Volume = séries × repetições × carga, só das séries marcadas.</Text>
          </Card>
        </Animated.View>
      )}

      <Text style={[T.h2, {marginTop: 26, marginBottom: 12}]}>Histórico</Text>
      {s.length ? (
        <>
          {s.map((x, i) => ({x, i})).reverse().map(({x, i}) => {
            const isOpen = open === i;
            const items = x.items || [];
            return (
              <Animated.View key={`${x.date}-${x.treino}-${i}`} layout={LinearTransition.duration(220)} style={{marginBottom: 4}}>
                <Card offset={3} style={{padding: 0}}>
                <Press accessibilityRole="button" accessibilityState={{expanded: isOpen}} aria-expanded={isOpen}
                  accessibilityLabel={`Treino ${x.treino}, ${dateBR(x.date)}, ${x.sets} séries. Toque para ${isOpen ? 'recolher' : 'ver o detalhe'}`}
                  onPress={() => setOpen(isOpen ? null : i)} style={P.itemHead} quiet scaleTo={0.99}>
                  <View style={[P.tag, {backgroundColor: TREINO_TONE[x.treino] || C.sky}]}><Text style={P.tagText}>{x.treino}</Text></View>
                  <View style={{flex: 1}}>
                    <Text style={P.itemTitle}>Treino {x.treino}{records[i].length > 0 ? '  ★ RECORDE' : ''}</Text>
                    <Text style={T.small}>{sessionLine(x)}</Text>
                  </View>
                  <Text style={P.pct}>{x.percent}%</Text>
                  <Icon name={isOpen ? 'chevron-up' : 'chevron-down'} size={18} color={C.muted} />
                </Press>
                {isOpen && (
                  <View style={P.detail}>
                    {items.length ? items.map((it) => (
                      <View key={it.id} style={P.detailRow}>
                        <Text style={P.detailName}>{it.nome}{records[i].includes(it.id) ? '  ★' : ''}</Text>
                        <Text style={P.detailMeta}>{it.series} × {it.reps} · {it.peso ? `${fmtKg(it.peso)} kg` : 'sem carga'}</Text>
                      </View>
                    )) : <Text style={T.small}>Treino registrado sem detalhe por exercício.</Text>}
                    {(x.skipped || []).map((k) => (
                      <View key={`pulado-${k.id}`} style={P.detailRow} accessibilityLabel={`${k.nome}: não feito`}>
                        <Text style={[P.detailName, P.skipName]}>{k.nome}</Text>
                        <View style={P.skipChip}><Icon name="close" size={12} color={C.white} /><Text style={P.skipChipText}>NÃO FEITO</Text></View>
                      </View>
                    ))}
                    <Press accessibilityRole="button" accessibilityLabel={`Apagar o registro do treino ${x.treino} de ${dateBR(x.date)}`} onPress={() => setAskDelete(x)} style={P.delete} quiet>
                      <Icon name="trash-outline" size={16} color="#9B2C4A" /><Text style={P.deleteText}>APAGAR ESTE REGISTRO</Text>
                    </Press>
                  </View>
                )}
                </Card>
              </Animated.View>
            );
          })}
          <Btn kind="ghost" icon="download-outline" text="EXPORTAR PLANILHA (CSV)" onPress={() => { void shareCsv(state); }} style={{marginTop: 8}} />
        </>
      ) : (
        <View style={P.empty}>
          <Icon name="barbell" size={36} color={C.pink} />
          <Text style={[T.h3, {marginTop: 10}]}>O primeiro vem aí.</Text>
          <Text style={[T.body, {textAlign: 'center', marginTop: 4, marginBottom: 16}]}>Finalize um treino para começar o seu histórico.</Text>
          <Btn text="IR PARA O TREINO" icon="arrow-forward" onPress={onTrain} />
        </View>
      )}
      <Confirm visible={!!askDelete} danger title="Apagar este registro?"
        text={askDelete ? `O treino ${askDelete.treino} de ${dateBR(askDelete.date)} sai do histórico, dos recordes e da sequência. Isso não pode ser desfeito.` : ''}
        confirmLabel="APAGAR" cancelLabel="MANTER"
        onConfirm={() => { if (askDelete) deleteSession(askDelete); setAskDelete(null); setOpen(null); toast.show('Registro apagado do histórico.'); }}
        onCancel={() => setAskDelete(null)} />
    </ScrollView>
  );
}

const P = StyleSheet.create({
  scroll: {padding: 20, paddingBottom: 170},
  stats: {flexDirection: 'row', gap: 10, marginTop: 18},
  week: {backgroundColor: C.sky, borderRadius: R.lg, padding: 16, marginTop: 12, overflow: 'hidden', ...INK},
  weekTitle: {fontSize: 11, fontWeight: '900', letterSpacing: 1.6, color: C.ink},
  weekRow: {flexDirection: 'row', justifyContent: 'space-between', marginTop: 12},
  dot: {width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(255,255,255,.75)', borderWidth: 2, borderColor: 'rgba(20,27,52,.35)', alignItems: 'center', justifyContent: 'center'},
  dotOn: {backgroundColor: C.yellow, borderColor: C.ink},
  dotToday: {borderColor: C.ink},
  dayLetter: {fontSize: 11, fontWeight: '900', color: 'rgba(20,27,52,.55)'},
  statX: {flex: 1, backgroundColor: C.card, borderRadius: R.lg, paddingVertical: 16, alignItems: 'center', borderWidth: 1.5, borderColor: C.line},
  statBig: {fontSize: 36, fontWeight: '900', color: C.ink, letterSpacing: -1},
  statLabel: {fontSize: 11, fontWeight: '700', color: C.muted, marginTop: 2},
  records: {overflow: 'hidden'},
  recTitle: {fontSize: 22, fontWeight: '900', color: C.white, marginTop: 6},
  vol: {fontSize: 34, fontWeight: '900', color: C.yellow, marginTop: 10, letterSpacing: -1},
  volSub: {fontSize: 13, fontWeight: '600', color: '#B7C1E3', letterSpacing: 0},
  recRow: {flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 9, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: 'rgba(255,255,255,.18)'},
  recName: {flex: 1, color: C.white, fontWeight: '700', fontSize: 14},
  recKg: {color: C.yellow, fontWeight: '900', fontSize: 14},
  recNote: {fontSize: 11, lineHeight: 16, color: '#B7C1E3', marginTop: 12},
  item: {backgroundColor: C.card, borderRadius: R.lg, marginBottom: 10, overflow: 'hidden', borderWidth: 1.5, borderColor: C.line},
  itemHead: {flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14},
  tag: {width: 42, height: 42, borderRadius: 14, borderWidth: 2, borderColor: C.ink, alignItems: 'center', justifyContent: 'center'},
  tagText: {fontSize: 18, fontWeight: '900', color: C.ink},
  itemTitle: {fontSize: 15, fontWeight: '800', color: C.ink},
  pct: {fontSize: 16, fontWeight: '900', color: C.green},
  detail: {paddingHorizontal: 14, paddingBottom: 14},
  detailRow: {flexDirection: 'row', justifyContent: 'space-between', gap: 10, paddingVertical: 7, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: C.line},
  detailName: {flex: 1, fontSize: 13, fontWeight: '700', color: C.ink},
  detailMeta: {fontSize: 12, color: C.muted, fontWeight: '700'},
  skipName: {color: '#9B2C4A', textDecorationLine: 'line-through'},
  skipChip: {flexDirection: 'row', alignItems: 'center', gap: 3, backgroundColor: '#E63950', borderRadius: R.pill, paddingHorizontal: 8, paddingVertical: 3},
  skipChipText: {fontSize: 10, fontWeight: '900', letterSpacing: 0.6, color: C.white},
  delete: {flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 10, paddingVertical: 10, borderRadius: R.pill, borderWidth: 1.5, borderColor: '#E7B3C1', backgroundColor: '#FBE3E8'},
  deleteText: {fontSize: 12, fontWeight: '900', letterSpacing: 0.8, color: '#9B2C4A'},
  empty: {alignItems: 'center', backgroundColor: C.card, borderRadius: R.lg, padding: 28, borderWidth: 1.5, borderColor: C.line},
});
