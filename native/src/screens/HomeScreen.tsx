import React from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {Text} from '../text';
import Animated, {FadeInDown, FadeInUp, ZoomIn} from 'react-native-reanimated';
import {capaDoTreino, EXERCISES, file, fileRatio, frameColor, personaShort, proximoTreino, Treino, treinoDeHoje, treinoDia, treinoTitle, TREINOS, SEMANA, BRACO} from '../data';
import {todayKey, useApp} from '../store';
import {streak as streakDays} from '../../logic';
import {ArtFrame, AText, Btn, Card, CountUp, Float, Icon, Kicker, Pattern, Pop, Pulse, Twinkle} from '../ui';
import {Flower} from '../glyphs';
import {C, R, T, TREINO_TONE as TONE, useNarrow} from '../theme';
import {PersonaPicker} from './Sheets';

type Props = {onOpenTreino: (t: Treino) => void; onStart: (t: Treino) => void};

function SectionTitle({over, title, delay = 0}: {over: string; title: string; delay?: number}) {
  return (
    <Animated.View entering={FadeInDown.delay(delay).duration(360)} style={{marginTop: 30, marginBottom: 14}}>
      <Kicker>{over}</Kicker>
      <Text style={[T.h1, {fontSize: 34, lineHeight: 34, marginTop: 4}]} accessibilityRole="header">{title}</Text>
    </Animated.View>
  );
}

export default function HomeScreen({onOpenTreino, onStart}: Props) {
  const app = useApp();
  const narrow = useNarrow();
  const {state} = app;
  const prog = Object.fromEntries(TREINOS.map((t) => [t, app.progress(t)])) as Record<Treino, ReturnType<typeof app.progress>>;
  // "Em andamento" = já marcou séries e ainda falta algum exercício (os marcados "não vou fazer" contam como resolvidos).
  const going = (p: ReturnType<typeof app.progress>) => p.sets > 0 && p.firstIncomplete >= 0;
  const hoje = treinoDeHoje();
  const next: Treino = TREINOS.find((t) => going(prog[t])) || proximoTreino();
  const pn = prog[next];
  const started = going(pn);
  const heroName = state.persona === 'loira' ? 'lateral_loira.png' : 'lateral_vinho.png';
  const hero = file(heroName);
  const stats: [number, string][] = [[state.sessions.length, 'Treinos'], [state.sessions.reduce((a, x) => a + x.sets, 0), 'Séries feitas'], [streakDays(state.sessions, todayKey()), 'Dias seguidos']];

  const tile = (t: Treino, i: number, delay: number) => {
    const p = prog[t];
    const capa = capaDoTreino(t, state.persona);
    const n = EXERCISES.filter((e) => e.treino === t).length;
    const over = SEMANA.includes(t) ? `${treinoDia(t).toUpperCase()} · ${n} EXERCÍCIOS` : `FICHA ${t} · ${String(n).padStart(2, '0')} EXERCÍCIOS`;
    return (
      <Animated.View key={t} entering={FadeInDown.delay(delay).duration(420)} style={{marginBottom: 12}}>
        <Pop accessibilityRole="button" accessibilityLabel={`Abrir treino ${t}`} onPress={() => onOpenTreino(t)} color={TONE[t]} radius={R.xl} offset={6} innerStyle={H.tile}>
          <Pattern kind={i % 2 ? 'dots' : 'stripes'} opacity={0.09} size={i % 2 ? 18 : 14} />
          <View style={{width: '62%', zIndex: 2}}>
            <Text style={H.tileOver}>{over}</Text>
            <Text style={H.tileBig} numberOfLines={1}>TREINO {t}</Text>
            <Text style={H.tileSub}>{treinoTitle(t)}</Text>
            <View style={H.tileFoot}>
              <Text style={H.tileLink}>ABRIR TREINO</Text><Icon name="arrow-forward" size={15} />
              {p.sets > 0 ? <View style={H.tileChip}><Text style={H.tileChipText}>HOJE {p.percent}%</Text></View>
                : t === hoje ? <View style={[H.tileChip, {backgroundColor: C.ink}]}><Text style={[H.tileChipText, {color: C.yellow}]}>É HOJE</Text></View> : null}
            </View>
          </View>
          <Float amplitude={4} rotate={i % 2 ? -4 : 5} duration={2800 + i * 400} style={H.tileArt}>
            <ArtFrame source={capa.image} ratio={capa.ratio} color={capa.frame} maxW={156} maxH={236} radius={16} style={H.anchor} />
          </Float>
        </Pop>
      </Animated.View>
    );
  };

  return (
    <ScrollView contentContainerStyle={H.scroll} showsVerticalScrollIndicator={false}>
      <Animated.View entering={FadeInDown.duration(420)}>
        <Card color={C.sky} offset={6} style={{padding: 22}} pattern={<Pattern kind="dots" opacity={0.16} size={18} />}>
          {state.persona !== 'loira' && <>
            <Twinkle size={18} color={C.ink} delay={200} style={{top: 156, right: 44}} />
            <Twinkle size={13} color={C.white} delay={700} style={{top: 238, right: 22}} />
            <Twinkle size={15} color={C.ink} delay={1200} style={{top: 330, left: 120}} />
            <Twinkle size={12} color={C.white} delay={500} style={{top: 300, left: 40}} />
          </>}
          <View style={H.heroPill}><Icon name="sparkles" size={13} /><Text style={H.heroPillText} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>SEU MOVIMENTO COMEÇA AQUI</Text></View>
          <Animated.View entering={ZoomIn.delay(450).springify().damping(7)} style={H.stickerPos}>
            <Float amplitude={3} rotate={8} duration={1800} style={H.sticker}><Text style={H.stickerText}>BORA!</Text></Float>
          </Animated.View>
          <AText entering={FadeInUp.delay(120).duration(420)} style={[H.heroTitle, narrow && {fontSize: 38, lineHeight: 38}]} accessibilityRole="header">VAI LÁ.{'\n'}FAZ VALER.</AText>
          <AText entering={FadeInUp.delay(220).duration(420)} style={H.heroSub}>Uma série de cada vez. O seu treino, ilustrado por Josperd.</AText>
          <View style={H.heroBottom}>
            <Animated.View entering={FadeInUp.delay(320).duration(420)} style={{width: narrow ? '58%' : '54%', paddingBottom: 4}}>
              <Pulse scale={1.035} duration={1300}><Btn icon="play" text={started ? 'CONTINUAR' : 'COMEÇAR'} label={started ? `Continuar treino ${next}` : `Começar treino ${next}`} onPress={() => onStart(next)} /></Pulse>
              <Text style={H.heroNote}>TREINO {next}{started ? ` · ${pn.percent}% hoje` : next === hoje ? ' · HOJE' : SEMANA.includes(next) ? ` · ${treinoDia(next).toUpperCase()}` : ''}</Text>
            </Animated.View>
            {state.persona === 'loira' && (
              <>
                <Float amplitude={5} rotate={-12} duration={2400} style={{position: 'absolute', top: 4, left: 2}}><Flower size={34} /></Float>
                <Float amplitude={6} rotate={10} duration={2900} style={{position: 'absolute', top: 62, left: 58}}><Flower size={24} /></Float>
                <Float amplitude={4} rotate={-6} duration={2100} style={{position: 'absolute', top: 18, left: 100}}><Flower size={18} /></Float>
              </>
            )}
            <Float amplitude={5} rotate={5} style={[H.poster, narrow && {right: -26}]}>
              <ArtFrame source={hero} ratio={fileRatio(heroName)} color={frameColor(heroName)} maxW={narrow ? 132 : 168} maxH={narrow ? 184 : 232} radius={16} style={H.anchor} imgLabel={`Ilustração de ${personaShort(state.persona)}`} />
            </Float>
          </View>
        </Card>
      </Animated.View>

      <SectionTitle over="Sua companhia" title="Escolha o personagem" delay={80} />
      <Animated.View entering={FadeInDown.delay(140).duration(360)}><PersonaPicker /></Animated.View>

      <View style={H.stats}>
        {stats.map(([n, label], i) => (
          <Animated.View key={label} entering={FadeInDown.delay(200 + i * 70).duration(360)} style={{flex: 1}}>
            <Card offset={3} style={{paddingVertical: 14, paddingHorizontal: 6, alignItems: 'center'}}>
              <CountUp value={n} style={H.statBig} />
              <Text style={H.statLabel} numberOfLines={1} adjustsFontSizeToFit>{label}</Text>
            </Card>
          </Animated.View>
        ))}
      </View>

      <SectionTitle over="Sua semana" title="Escolha seu treino" delay={260} />
      <Text style={[T.small, {marginTop: -6, marginBottom: 14}]}>Segunda C, terça D, quinta E e sexta F. C e E empurram; D e F puxam.</Text>
      {SEMANA.map((t, i) => tile(t, i, 300 + i * 90))}
      <SectionTitle over="Treinos de braço" title="Fichas A e B" delay={640} />
      {BRACO.map((t, i) => tile(t, i, 680 + i * 90))}
    </ScrollView>
  );
}

const H = StyleSheet.create({
  scroll: {padding: 20, paddingBottom: 170},
  heroPill: {alignSelf: 'flex-start', maxWidth: '86%', flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.card, borderRadius: R.pill, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 2, borderColor: C.ink},
  heroPillText: {fontSize: 11, fontWeight: '800', letterSpacing: 1, color: C.ink},
  stickerPos: {position: 'absolute', top: 70, right: 14, zIndex: 3},
  sticker: {backgroundColor: C.pink, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 6, borderWidth: 2, borderColor: C.ink},
  stickerText: {fontSize: 17, fontWeight: '900', color: C.ink, letterSpacing: 1},
  heroTitle: {fontSize: 48, fontWeight: '900', letterSpacing: -1, color: C.ink, lineHeight: 46, marginTop: 18},
  heroSub: {fontSize: 14, lineHeight: 21, color: 'rgba(20,27,52,.82)', fontWeight: '500', marginTop: 12, maxWidth: '78%'},
  heroBottom: {marginTop: 14, minHeight: 200, justifyContent: 'flex-end'},
  heroNote: {fontSize: 11, fontWeight: '800', color: 'rgba(20,27,52,.7)', marginTop: 8, textAlign: 'center'},
  poster: {position: 'absolute', right: -34, bottom: -32},
  anchor: {alignItems: 'flex-end', justifyContent: 'flex-end'},
  stats: {flexDirection: 'row', gap: 6, marginTop: 14},
  statBig: {fontSize: 34, fontWeight: '900', color: C.ink, letterSpacing: 0},
  statLabel: {fontSize: 12, fontWeight: '700', color: C.muted, marginTop: 0},
  tile: {padding: 20, minHeight: 232, justifyContent: 'center'},
  tileOver: {fontSize: 12, fontWeight: '800', letterSpacing: 1.3, color: C.ink},
  tileBig: {fontSize: 38, fontWeight: '900', letterSpacing: 0, color: C.ink, marginTop: 8, lineHeight: 44},
  tileSub: {fontSize: 15, color: 'rgba(20,27,52,.82)', fontWeight: '500', marginTop: 6},
  tileFoot: {flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 16, flexWrap: 'wrap'},
  tileLink: {fontSize: 13, fontWeight: '800', letterSpacing: 1, color: C.ink},
  tileChip: {backgroundColor: C.card, borderRadius: R.pill, paddingHorizontal: 10, paddingVertical: 4, marginLeft: 6, borderWidth: 2, borderColor: C.ink},
  tileChipText: {fontSize: 11, fontWeight: '800', color: C.ink, letterSpacing: 0.6},
  tileArt: {position: 'absolute', right: -28, bottom: -30},
});
