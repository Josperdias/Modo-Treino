# Changelog — Modo Treino

Formato inspirado em [Keep a Changelog](https://keepachangelog.com/pt-BR/). Versionamento semântico.

## [1.5.0] — 2026-12-20

### Quatro treinos novos para a semana, sem perder os de braço 💪
- **Treinos C, D, E e F** da proposta de 4 treinos: segunda **C** (peito, tríceps, ombros e abdômen), terça **D** (costas, bíceps, trapézio e pernas), quinta **E** (ombros, peito, tríceps e abdômen) e sexta **F** (posteriores, costas, bíceps e escápulas). São 26 exercícios, com as séries e as faixas de repetição da proposta (16, 14, 16 e 14 séries).
- Os **treinos de braço A e B continuam iguais**, com os mesmos exercícios, cargas, séries e histórico. No início eles ficam na seção "Fichas A e B", e na tela do treino aparecem como **BRAÇO**.
- Por enquanto cada espaço usa o **exercício principal** da proposta. O sorteio das variações fica para quando as ilustrações delas estiverem prontas.
- O início sugere o treino do dia (ou o próximo da semana) e marca **É HOJE** no cartão certo.

### Ilustrações da Camila nos treinos novos ✿
- **16 ilustrações novas da Camila**: tríceps francês em pé, tríceps testa no chão, abdominal curto, dead bug, remada curvada com barra reta, agachamento goblet, desenvolvimento em pé, supino unilateral no chão, tríceps francês unilateral, coice de tríceps, marcha parada, terra romeno, ponte de glúteo, remada supinada com barra W, rosca inversa e alcance com halter no chão.
- O **supino reto no chão (C1)** ainda não tem ilustração e aparece como "sem imagem do exercício".
- Crucifixo no chão (C3) e remada unilateral com apoio na coxa (D4) usam, por enquanto, a ilustração feita com banco; a nota do exercício avisa.
- Com o Josperd escolhido, os exercícios que só têm a arte da Camila mostram a dela, no quadro rosa e com o aviso "Arte da Camila".
- Nomes longos de exercício diminuem a letra para não quebrar a palavra no meio.

## [1.4.18] — 2026-12-20

### Quadro do tamanho da ilustração: rosa para a Camila, azul para o Josperd 🌸
- O quadro de cada ilustração **toma a forma da imagem**: as artes quadradas da Camila ganham quadro quadrado e as do Josperd, retrato, **sem as faixas vazias** em volta. A arte continua inteira, sem corte.
- A cor segue quem desenhou: **rosa** na arte da Camila e **azul** na do Josperd (inclusive quando a arte dele aparece no lugar da dela).
- Vale para o modo execução, a miniatura do descanso, a lista do treino, o cartão do treino, o início, a edição do exercício, a coleção, a escolha de personagem e a busca, no app e no site.

### Correções no histórico
- **Ordem do calendário**: o histórico é sempre ordenado por data e hora, inclusive depois de importar um backup fora de ordem. Antes, os recordes (★) podiam aparecer no treino errado.
- **Finalizar de novo no mesmo dia** agora **atualiza** o registro de hoje (com as séries feitas depois) em vez de recusar com "já finalizado".
- **Exercícios "não vou fazer"** aparecem no detalhe do registro com o selo **NÃO FEITO**, e entram na planilha CSV com 0 séries.
- **Apagar um registro**: botão "APAGAR ESTE REGISTRO" no detalhe, sempre com confirmação. Recordes e sequência são recalculados.
- Registros sem hora (antigos ou importados) não mostram mais "· ·" na linha de resumo. A hora passa a ser gravada sempre como HH:MM.
- Histórico salvo com dados inválidos é limpo ao abrir o app, em vez de quebrar a tela de progresso.

## [1.4.17] — 2026-12-20

### Camila Camomila com ilustrações novas em todos os exercícios ✿
- **13 ilustrações novas da Camila** (a ruivinha), no app e no site: rosca direta na barra W, rosca concentrada, rosca martelo, remada curvada unilateral, encolhimento com barra, remada alta, rosca martelo de frente, rosca Scott, supino reto, crucifixo, pullover, elevação frontal e elevação lateral.
- Os 4 exercícios que antes mostravam a arte do Josperd com aviso quando a Camila estava escolhida (rosca direta, remada unilateral, rosca Scott e supino) agora têm a arte dela. A elevação frontal na polia baixa (B3) continua sem demonstração para os dois personagens.
- O cartão do Treino B no início usa o supino da Camila (antes usava o crucifixo, por falta da arte).

### Correções no treino
- **Notificação do treino**: no exercício sem demonstração (B3) o cartão mostrava a capa decorativa como se fosse o movimento; agora mostra só o personagem.
- **Descanso**: a miniatura do próximo exercício sem demonstração aparece esmaecida e com o aviso "SEM IMAGEM DO EXERCÍCIO".
- **Lista do treino**: o exercício marcado "não vou fazer" aparece com o selo vermelho e "NÃO VOU FAZER HOJE" (antes parecia só não começado, "0/3"). O botão vira **REVER** quando tudo foi feito ou pulado, e a contagem de exercícios de cada treino vem dos dados (não é mais um número fixo).
- **Início**: um treino em que só faltam exercícios pulados não aparece mais como "CONTINUAR".
- **Modo execução**: o botão ⏭ fica apagado no último exercício, como o ⏮ no primeiro.

## [1.4.16] — 2026-10-20

### Música da pausa e rodízio só com faixas aprovadas 🎧
- Ao **pausar** o jogo secreto passa a tocar uma música própria (trip-hop noir) em vez de silêncio; ao voltar, a trilha da fase retorna com fade. Em segundo plano tudo continua calando.
- O lote de faixas automáticas da 1.4.15 saiu do rodízio (foi considerado genérico); voltam uma a uma, depois de aprovadas.

## [1.4.15] — 2026-10-20

### 4 músicas para cada parte do segredo 🎧
- O jogo escondido agora tem **44 músicas originais**: **4 diferentes entre si em cada parte** (menu, bônus e cada mundo), de gêneros, andamentos e melodias distintos (chillwave, disco-funk, cravo barroco, ragtime, samba, hyperpop, valsa, pop-punk, trip-hop, eurodance, chip-metal, harpa, glitch, industrial, gamelan, krautrock, épico de ficção científica, surf rock, jig de marinheiros, doom, flamenco, ukulele, shoegaze, hard techno, phonk e mais). Ao entrar numa parte toca a próxima do rodízio, e a mesma faixa nunca repete duas vezes seguidas. O som continua desligado por padrão.

## [1.4.14] — 2026-10-20

### Mais música no segredo 🎧
- O jogo escondido ganhou **8 trilhas novas**, em outros gêneros (synthwave, electro-swing, dub techno, drum & bass, bossa lo-fi, taiko e metal em 5/4, minimalismo de vidro, lo-fi de papel), todas originais e feitas por código. Cada mundo agora tem **mais de uma música** e, ao entrar nele, toca a próxima do rodízio: a mesma faixa não repete duas vezes seguidas.

## [1.4.13] — 2026-10-19

### Jogabilidade e gráficos 🕹️
- **Sala do portal removida** (o botão, a barreira e o portal azul "trancado" atrapalhavam o jogo): agora só existem os portais normais.
- **Gráficos de volta**: o modo leve não reduz mais o tamanho da tela do jogo (isso podia deixar o desenho cortado ou sumido no Android). Ele só tira efeitos pesados e limita os quadros por segundo.

## [1.4.12] — 2026-10-19

### Mais leve de verdade no celular 🕹️
- O jogo agora **começa no modo leve** no app (sem brilhos, sem a transição pesada de portal, menos partículas e fundo mais simples) e, se o celular ainda não der conta, passa **sozinho** para o nível mínimo e guarda isso como Modo leve. Telas de 90/120 Hz deixam de desenhar mais de 60 quadros por segundo.
- A tela de erro mostra mais detalhes (qual parte do desenho falhou) para eu corrigir de vez o erro dos portais e da linha de recorde.

## [1.4.11] — 2026-10-19

### O jogo não para mais num erro de desenho 🕹️
- O desenho do jogo agora é feito em **partes isoladas** (fundo, plataformas, itens, inimigos, herói, efeitos, textos...). Se uma delas der erro no seu aparelho (o motor de desenho do Android é mais rígido que o do navegador), só ela some naquele quadro e a partida **continua**. A pausa mostra qual parte falhou, para eu poder corrigir de vez.

## [1.4.10] — 2026-10-19

### O segredo não cai mais por erro de som, desenho ou diário 🕹️
- Erros de **som, vibração, desenho e diário** agora são isolados: o quadro com problema é pulado, o desenho recomeça do zero em modo leve e a partida **continua** (antes qualquer um desses erros derrubava o jogo). Se ainda assim o jogo parar, a tela de aviso mostra o motivo, tem **TENTAR DE NOVO** e a partida guardada continua disponível.

## [1.4.9] — 2026-10-19

### O segredo roda em aparelho fraco e vicia mais 🕹️
- **Bem mais leve**: o desenho do jogo gasta até 3× menos chamadas ao Skia (plataformas, fitas e engrenagens viraram figuras guardadas e reaproveitadas). Se o aparelho não aguentar, o jogo **simplifica sozinho** (sem brilhos, menos partículas, 30 quadros/s e resolução menor). Quem quiser pode forçar o **Modo leve** no menu de pausa.
- **Dificuldade sobe aos poucos**: até uns 300 m é só plataforma comum e larga; móveis aparecem depois dos 140 m, frágeis depois dos 300 m, inimigos só depois dos 220 m e a dificuldade máxima só perto dos 2400 m.
- **Diário de descobertas**: mundos, portais, inimigos, poderes, tipos de chão e feitos ficam **salvos** a cada descoberta (o que ainda não foi visto aparece como ???, com uma pista). O botão de livro na abertura abre o Diário e o fim de jogo lista o que entrou nele.
- **Partida guardada**: o jogo salva a partida a cada 10 s e ao pausar. Se o app fechar no meio, a abertura do jogo mostra **CONTINUAR** e a partida volta exatamente de onde parou.

## [1.4.8] — 2026-10-19

### O segredo ficou mais justo 🕹️
- O **jogo escondido** foi refeito para jogar de verdade: plataformas **bem maiores** e vãos menores no começo, só plataforma comum nos primeiros metros, dificuldade subindo devagar (como no Doodle Jump), muito menos inimigos e só depois de bastante altura. A animação de escolher o personagem agora **vai e volta** (da direita para a esquerda e da esquerda para a direita). O botão de tiro ficou menor e não cobre mais as plataformas.
- **Mais estável**: os efeitos sonoros usam bem menos recursos do aparelho (antes dezenas de players podiam travar o app) e um erro dentro do jogo não fecha mais o app: aparece um aviso e dá para voltar.

## [1.4.7] — 2026-10-19

### O segredo ganhou som 🎧
- O **jogo escondido** agora tem **trilhas e efeitos sonoros originais**, feitos por código: uma música para cada parte do jogo e sons para pular, pegar fitas, atirar e atravessar portais. Tudo vem **desligado**; ligue pelo botão de alto-falante na abertura do jogo ou no menu de pausa (com volume). Se a música do app estiver tocando, ela é pausada quando você liga a trilha do jogo. A pista continua a mesma: ele mora onde o app conta a própria versão.

## [1.4.6] — 2026-10-19

### O segredo ficou bem maior 🕹️
- O **jogo escondido** ganhou uma tela de abertura nova (com animação de PRESS START e carregamento), **inimigos, portais, poderes e mundos diferentes**. Continua offline, com Josperd e Camila, e a pista continua a mesma: ele mora onde o app conta a própria versão.

## [1.4.5] — 2026-10-16

### Um segredo novo 🕹️
- Tem um **jogo escondido** no app. A pista: ele mora onde o app conta a própria versão. Funciona offline, com Josperd e Camila.


### Treino: "não vou fazer" com dupla verificação
- **Botão X vermelho** ao lado do "?" em cada exercício para desistir dele. Pede confirmação ao marcar e, de novo, ao finalizar o treino ("Confirmar o que ficou de fora?").
- **Dá para se arrepender**: o aviso fica **na frente da ilustração**, com degradê circular vermelho, X grande, faixas amarelas e pretas e o botão **VOLTAR E FAZER ESTE**; tocar numa série também desfaz. Na barrinha de progresso o exercício pulado fica vermelho. O nome do exercício aparece riscado em vermelho, com o selo "FORA DO TREINO DE HOJE", e séries e carga ficam esmaecidas. Acima da barra de botões aparece uma divisa vermelha com degradê e "x" que crescem de baixo para cima. Cada exercício abre sempre no topo da tela.
- O treino salvo no histórico guarda o que ficou de fora; o treino só fica "completo" quando tudo foi feito ou decidido.
- **Progresso verde não se perde mais ao voltar**: abrir o player pelo mini rádio durante o treino não fecha mais o treino, e o app lembra em qual exercício você parou (por dia e treino).

### Rádio e player
- **Aba Rádio com o mundo atrás de tudo**: o globo ocupa a área inteira (inclusive atrás do título e da busca), com busca e botões (dado SURPREENDA-ME, PAÍSES, ESTILOS) por cima; a legenda fica embaixo da bandeira; estilos agrupados e recolhíveis; o cartão da estação virou uma faixa branca compacta (OUVIR, NA BAG, lista) que **recolhe** (seta ⌄) numa bolinha com a bandeira para o globo aparecer inteiro. Um **"i"** no canto superior direito do cartão abre "Sobre a rádio": estilos, qualidade, popularidade, onde fica, o que está tocando e o botão VER NO GLOBO.
- **O mini rádio agora aparece na aba Rádio** e também durante o treino.
- **"Tocando agora" não cobre mais a tela toda**: o painel rola, a capa se adapta à altura e o treino continua aparecendo no topo.
- **Transição suave dos painéis**: o fundo escuro surge com fade (sem a quina dura) e a folha sobe com uma borda de degradê rosa com bolinhas que vão sumindo.
- Bolinha da barra de tempo não é mais cortada nas pontas.

### Notificação de música
- **Bolinha na barra de tempo do cartão**: uma bolinha amarela com contorno marca a posição da faixa (a barra continua só de toque: tocar numa região pula para ela; arrastar é no estilo PLAYER).

### Fitas personalizáveis (parte 1)
- **Mais opções ⋯ → PERSONALIZAR FITA**: a personalização aparece **na própria fita** (a lista, o cassete grande do player e o da aba Fitas). Tela com a fita em cima (fixa) e os controles rolando embaixo.
- **Cor**: 8 lisas e 6 em **xadrez de duas cores** (preto e branco, rosa e branco, amarelo e preto, azul e branco, vermelho e preto, roxo e rosa), mais **padrão no corpo da fita** (bolinhas, listras, xadrez, estrelas).
- **Borda da fita**: xadrez preto e branco, listras de obra (amarelo e preto) ou docinho (rosa e branco).
- **Figurinhas arrastáveis**: até 6; arraste com o dedo para o lugar que quiser na fita, **gire** e **aumente com os dedos** (pinça e giro com dois dedos, ou arrastando a bolinha do canto da figurinha selecionada; os botões de girar de 15 em 15° e de tamanho continuam), ou tire. Nas beiras a figurinha **passa por cima da borda e da moldura** em volta da fita e só é **cortada na beira da moldura amarela** (a prévia da tela de personalizar também tem a moldura, para ver igual ao player). O centro nunca sai da fita, então dá para pegar de volta.
- **Imagem no rótulo**, atrás do nome da fita (escolhida no celular e copiada para o app). **USAR A CAPA DO ÁLBUM DA MÚSICA**: pega a capa que vem dentro do arquivo da música (a mesma que o app de música do celular mostra); se a música não tiver capa, o app avisa. **AJUSTAR A IMAGEM COM O DEDO**: arraste para escolher a região que aparece e use dois dedos para dar zoom (zoom de 0,25× a 3×); as setas e os botões de zoom continuam lá. Onde a imagem não cobre o rótulo fica o **azul padrão** (com bordinha azul clara), qualquer que seja a cor da fita. **Como a imagem encaixa**: PREENCHER (cobre toda a área), INTEIRA (aparece inteira e pode ficar menor, sem preencher tudo) ou ESTICAR (força o ajuste à área toda).
- **Anotação** de até 280 letras ("fita anotada"): bilhetinho amarelo na lista, começo da anotação na linha e cartão no "Tocando agora".
- Tudo fica só neste celular. **VOLTAR AO PADRÃO** limpa a fita (e apaga a cópia da imagem).

## [1.4.4] — 2026-10-14

### Ajustes a partir do seu teste da 1.4.3
- **Cartão da notificação cabe na moldura do Android**: a fileira de botões (♥ ⏮ ⏯ ⏭ e o botão do app) estava cortada nas pontas; agora cabe até em celulares de 360 dp.
- **Toque na barra de tempo do cartão pula a música** (20 zonas, de 5% em 5%). Arrastar continua só no estilo PLAYER: o Android não aceita barra arrastável em cartão personalizado.
- **Busca que acompanha as fitas**: o campo de busca continua no lugar de sempre; ao passar por ele rolando a lista, uma cópia compacta desce do topo (com animação) e some ao voltar. Tem contagem e botão de limpar, e o teclado não se perde quando o filtro encurta a lista.
- **Visor LCD do rádio dourado**: o fundo verde agora preenche a caixa em qualquer largura.

## [1.4.3] — 2026-10-14

### Correções (a partir do seu teste no celular)
- **O rádio dourado só aparece quando há música tocando.** Antes ele ficava na tela inicial mesmo sem nada ("Bag Treino B · Sem fita").
- **Animação lisa**: o desenho não mede mais a tela depois de aparecer (era isso que fazia as peças "pularem" e não encaixarem); alturas fixas, adesivos todos dentro da área.
- **Setinha para recolher** (⌄ no topo do rádio): ele vira uma tirinha dourada com o nome da música, play/pausa e uma setinha (⌃) para abrir de novo. A altura anima e as duas versões trocam com fade.
- **Notificação de música: volta o CARTÃO ILUSTRADO** (azul-céu pontilhado, fita colorida, botões em adesivo, ♥) também no motor novo, como padrão. Os botões falam direto com o player (funcionam com o app fechado) e a barra de tempo anda sozinha. **Ajustes → Notificação da música** troca entre **CARTÃO** e **PLAYER** (o do Android, com a barra de tempo arrastável).
- O Android desenha o cartão dentro de uma moldura (com o cabeçalho "Modo Treino · agora") e não deixa arrastar o tempo; é uma regra do sistema para cartões personalizados.

## [1.4.2] — 2026-10-13

### Motor de música novo (Media3): a música não depende mais do app aberto
- A reprodução agora é feita por um **serviço nativo do Android (Media3/ExoPlayer)**. Ele passa para a **próxima música sozinho**, mesmo com a **tela bloqueada** ou o app em segundo plano, e responde aos botões do **fone e do Bluetooth**.
- **Foco de áudio**: outro app (Gemini, chamada...) pausa a música; ela só volta sozinha quando a pausa foi do sistema, nunca depois de uma pausa sua.
- Fila, repetir, embaralhar, volume, velocidade, **Tocar a seguir** e arrastar a posição funcionam pelo serviço. Se um arquivo sumiu, ele **pula para a próxima**; a rádio que cai **tenta reconectar**. Ao reabrir o app, a fila e a posição voltam **pausadas**.
- Rádio e músicas do celular nunca tocam juntas (um único motor).

### Player e notificação (visual novo)
- **Barra "tocando agora" em rádio dourado**: janela da fita, **visor LCD verde** com o nome da música rolando, relógio e barra de segmentos, equalizador, alto-falantes, adesivos (estrela, raio, carinha, nota, selo MUSIC) e teclas voltar/pausar/próxima. Respeita "reduzir movimento".
- **Notificação de música (Media3) em tela cheia** como a do sistema: **arrasta a posição**, anterior/play/próxima, **♥ favoritar** e a **capa do app** (a fita colorida da música sobre o azul-céu; planeta para a rádio) em vez da capa genérica.
- **Barra de abas** no estilo do app: fundo de bolinhas, fileira perfurada de fita no topo e aba ativa amarela com contorno creme e sombra rosa.
- **Timer para dormir no próprio serviço** (vale com o app em segundo plano): a música some devagar nos últimos 8 s e pausa. **Nome da música da rádio** (ICY) lido pelo Media3 e mostrado no miniplayer e na notificação.
- Busca de fitas com contagem, botão de limpar e "ir para a que está tocando"; miniplayer fixo na lista; bolinha do tempo com animação suave.

### O que muda (e o que perde por enquanto)
- A notificação de música agora é a **do sistema (Media3)**, em tela cheia, com a capa do app e o ♥; o **cartão ilustrado** antigo (fita, barra amarela, botões redondos) **não aparece** nesta versão. A notificação do **treino** continua igual.
- **Crossfade** não funciona com o motor novo (o ajuste continua na tela, mas não tem efeito). O **timer de dormir** e o **nome da faixa das rádios** agora funcionam pelo serviço.
- Para voltar ao motor antigo, o app é compilado com `EXPO_PUBLIC_MODO_NATIVE_AUDIO=0`; o 1.4.1 também continua disponível nas releases.
- Nova permissão normal: `ACCESS_WIFI_STATE` (mantém o Wi-Fi ligado para a rádio com a tela apagada).

### Honestidade
- Verificado: 86 testes de lógica, 43 de interface, typecheck, bundle e compilação do Android no CI. **Não** verificado em aparelho real: avanço com a tela bloqueada, foco de áudio, fones/Bluetooth, HyperOS.

## [1.4.1] — 2026-10-12

### Atualização baixa DENTRO do app
- **ATUALIZAR AGORA** agora baixa aqui mesmo, com **barra de progresso, MB e CANCELAR**, em vez de abrir o navegador. O download é feito pelo **gerenciador do Android** (módulo próprio `native/modules/modo-apk`): continua com o app fechado, aparece em *Downloads* e numa notificação do sistema.
- Ao terminar, o app **confere o SHA-256** do arquivo com o publicado na release e o tamanho; se não bater, apaga e avisa. Depois o botão **ABRIR E INSTALAR** leva à tela de Downloads: toque em `modo-treino-X.apk` e confirme a instalação.
- **Por que não instala direto de dentro do app?** O Android só deixa um app abrir o instalador se ele declarar a permissão `REQUEST_INSTALL_PACKAGES`, e o 1.3.2, que a declarava, **não abriu** no seu Xiaomi ("problem parsing the package"). O 1.4.1 continua **sem** essa permissão: baixa e confere dentro do app, e o toque final de instalar é do Android.
- Sai o código antigo de baixar para o cache e o botão "Permitir instalar" (e a dependência `expo-intent-launcher`).

## [1.4.0] — 2026-10-12

### Duas notificações novas, no visual do app
- **Música (azul-céu pontilhado)**: fita colorida ilustrada, nome, "Bag Treino A · …", barra amarela com tempo, e botões redondos **♥ favoritar · ⏮ anterior · ⏯ tocar/pausar · ⏭ próxima** + botão rosa que abre o app. **Rádio ao vivo** usa o cartão rosa com o globo e o selo **AO VIVO**. Aparece também com a **tela bloqueada**.
- **Treino (verde-menta pontilhado)**: a **ilustração do exercício** (Josperd ou Camila, a ruivinha), "A1 · BÍCEPS", o nome grande e o selo **"Séries feitas: 2/5"**. Botões: **✓ concluir série**, **⏭ próximo exercício** e **⋯ abrir o app**. No **descanso** o selo vira a **contagem regressiva** (o Android conta sozinho) e os botões viram **⏸ pausar/retomar o descanso** e **⏭ pular o descanso**.
- Cada uma é uma notificação **própria e separada** (canais "Música tocando" e "Treino em andamento"). A de música roda como serviço em primeiro plano, então a música **não morre em segundo plano**, e responde aos botões do **fone e do Bluetooth**. Deslizar o cartão pausado (ou fechar o app) encerra o player.
- Implementado como módulo nativo próprio (`native/modules/modo-notif`, Kotlin). Saem o `expo-notifications` (e com ele o Firebase) e os controles genéricos de tela de bloqueio do `expo-audio`.
- **Ajustes → Notificações** agora mostra o estado real no seu Android (permissão, canais, aparelho), abre **direto** a tela de notificações do app e tem **TESTAR AS DUAS** (mostra os dois cartões de exemplo por 20 s).
- **Novo no descanso do app**: botão **PAUSAR / RETOMAR** (a contagem congela e continua de onde parou).

### Nova aba BUSCAR
- Uma caixa só para achar **exercícios** (nome, grupo, código A1, treino, nota — sem acento), **fitas**, **bags**, **rádios** (do cache e do diretório online) e **treinos já feitos** (por exercício ou data, ex.: `01/10`). Tocar num exercício **começa o treino naquele exercício**; tocar numa fita ou rádio **toca na hora**. Atalhos de grupo muscular e **buscas recentes**.

### Barra do player com bolinha
- **Segure a bolinha e arraste** até o ponto exato (o tempo acompanha o dedo e a música só pula ao soltar); toque direto também continua valendo. O volume ganhou o mesmo arrasto. Área de toque maior (40 dp).

### Extras
- **Meu vídeo de execução**: em *Ajustar* de cada exercício dá para guardar **o seu próprio vídeo** (da galeria); aparece como **VER MEU VÍDEO** no modo execução. Fica só no celular (cópia dentro do app); remover apaga só a cópia.
- **Voz do treino** (desligada por padrão): o Android fala o exercício, a série concluída e o descanso.

### Honestidade
- Verificado: lógica (44 testes), interface (41 testes no navegador), typecheck, bundle Android, XML dos layouts das notificações (aapt2) e uma **prévia renderizada dos cartões**. **Não** verificado em aparelho real: como o seu Android/HyperOS desenha os cartões (o sistema desenha o cabeçalho "Modo Treino · … · agora" e pode limitar altura/cor), botões do fone e vídeo. Use **Ajustes → TESTAR AS DUAS** e me conte o que apareceu.

## [1.3.4] — 2026-10-12

### Manifesto enxuto (menos "ruído" para o Play Protect)
- Saem as permissões que o app **não usa**: **microfone** (`RECORD_AUDIO`), `RECEIVE_BOOT_COMPLETED`, o registro de push (`c2dm`) e **15 permissões de "badge" de launchers** (Huawei, Sony, HTC, Samsung, Oppo…) que uma biblioteca de notificações trazia. Ficam: internet, ler músicas, notificações, vibrar, manter ligado e áudio em segundo plano.
- Novo guia **`docs/VERIFICACAO-GOOGLE.md`** com tudo pronto para registrar o app no Google (pacote e SHA-256 do certificado). **O bloqueio "App blocked to protect your device" só some com esse registro**: ele é sobre o desenvolvedor, não sobre permissões.

## [1.3.3] — 2026-10-12

### Correção de instalação
- O **1.3.2 não abriu** num Xiaomi/HyperOS (*"There was a problem parsing the package"*). O arquivo estava íntegro; a única diferença de manifesto para o 1.3.1, que abriu, era a permissão `REQUEST_INSTALL_PACKAGES`. O 1.3.3 **não declara mais essa permissão**.
- Por isso **"Atualizar agora" abre o download pelo sistema** (você toca em *Abrir* e depois em *Instalar*), em vez de instalar de dentro do app. O cartão de aviso no topo continua igual, com as novidades. (O código de instalar dentro do app foi mantido atrás de uma chave `INSTALAR_NO_APP`.)

## [1.3.2] — 2026-10-12

### Atualização dentro do app
- **Aviso de versão nova no topo do app** (cartão no estilo do site, no lugar do aviso genérico do Android): mostra a versão, o tamanho, **"O que há de novo"** (vem do CHANGELOG da release) e o botão **ATUALIZAR AGORA**.
- **Baixa aqui mesmo**, com barra de progresso (e cancelar), confere o tamanho do arquivo e abre o instalador do Android; você só confirma. O Android só aceita a atualização se o APK for assinado com a **mesma chave**. Se o Android pedir, o botão **PERMITIR INSTALAR** abre a tela certa.
- *Depois* dispensa o aviso daquela versão (ele não volta ao reabrir); **Verificar agora** em Ajustes mostra de novo.
- Nova permissão: `REQUEST_INSTALL_PACKAGES` (necessária para abrir o instalador). **Removida no 1.3.3** (ver acima).

### Notificações aparecem de verdade
- No Android 13+ **sem a permissão de notificações nenhuma notificação aparece, nem a do player**. O app agora **pede a permissão na primeira abertura** e mostra o estado em **Ajustes → Notificações** (com botão para permitir ou abrir as configurações do Android).

### Nome do arquivo e release
- O APK deixa de ter **"-teste"** no nome: `modo-treino-1.3.2.apk`. A release agora se chama "Modo Treino 1.3.2", não é mais pré-release e traz as novidades no topo.

### Instalação
- A página `/baixar/` explica o bloqueio **"App blocked to protect your device"** do Play Protect (verificação de desenvolvedor exigida no Brasil desde 30/09/2026) e as saídas.

## [1.3.1] — 2026-10-12

Ajustes a partir do uso no aparelho real.

### Rádio do mundo
- **Planeta neon retrô**: volta o planeta de **pontinhos** (hexágonos), agora em **rosa-choque, roxo e azul elétrico** (neon retrô), num **espaço estrelado** índigo com halo rosa→azul. Países vizinhos **nunca repetem a cor** e têm fronteira fina e **nome em português** (aparecem mais nomes quanto mais perto você chega).
- **Pontos que se leem**: as rádios são **pinos índigo com contorno creme**; ao tocar numa, ela fica **vermelha**; ao começar a tocar, **verde** (com anel pulsando). Legenda na tela.
- **Rádios espalhadas pelo país**: quando muitas rádios têm a mesma coordenada (centro da cidade/país), elas são espalhadas dentro do próprio país em vez de virar um ponto só. A localização continua aproximada.
- **Nome da faixa**: o app lê os metadados do stream (ICY) a cada 20 s e mostra "♪ Artista – Música" no cartão da rádio, no player e no mini player (e na tela de bloqueio). Rádios que não publicam isso mostram "Esta rádio não informa a faixa".
- **País certinho**: o cartão mostra a bandeira e o país por extenso; novo botão **PAÍSES** lista todos com a quantidade de rádios; vários pontos juntos viram o botão **+N** para escolher pelo nome.
- **Estilos**: 20 estilos (Pop, Rock, Sertanejo, MPB, Funk, Samba, Gospel, Notícias…); ao escolher um, o globo mostra **só** as rádios daquele estilo.
- O globo **para de desenhar quando você sai da aba** Rádio (antes continuava rodando escondido, o que travava as outras abas e gastava bateria).

### Tocando agora
- Tocar no **mini player** abre o cartão **"Tocando agora"**: a **fita girando** (ou o globo, se for rádio), nome, de onde vem, barra de progresso com tempo, **repetir · anterior · play/pausar · próxima · coração** e volume. O coração guarda na bag **Favoritas**.

### Notificações
- **Música/rádio**: a notificação do player ganhou **arte da fita** (uma cor por música, igual ao cassete da lista) ou **globo** para rádios, com nome, de onde vem (fita da bag X / país da rádio) e o **nome da faixa** quando a rádio informa. Controles: o que o sistema oferece para o player (tocar/pausar). *Anterior/Próxima e o cassete girando na notificação não são possíveis com o motor de áudio atual.*
- **Exercício** (separada): fixa durante o modo execução, mostra "Treino A · exercício 3/6" e a série atual; ao tocar nela, volta para o treino. Liga/desliga em Ajustes → *Notificação do exercício*. Pede a permissão de notificações na primeira vez (Android 13+).

### Instalação
- A página `/baixar/` agora explica o **aviso do Play Protect** (app fora da Play Store que o Google ainda não analisou) e como seguir com segurança.

### Fitas
- Lista **virtualizada**: rola até o fim sem o botão "ver mais" (só as linhas visíveis existem) e as linhas ficaram leves (sem animação por linha).
- **Fitas coloridas**: cada música tem seu cassete, em 8 cores, para reconhecer de relance.

### Técnico
- `android.versionCode` agora acompanha a versão (1.3.1 = 10301) e o `verify.py` confere. O 1.3.0 saiu com versionCode 1 (padrão do Expo).
- Leitor ICY (`scripts/globe/icy.js`) com testes contra um servidor de verdade.

## [1.3.0] — 2026-10-12

### Novo
- **Rádio do mundo com globo 3D** (aba **Rádio**): milhares de estações do diretório aberto Radio Browser como pontos num globo 3D (three.js).
  Arraste para girar, pinça para zoom, toque num ponto ou num país; busca por nome/país/estilo, **Surpreenda-me**, painel com **OUVIR** e **NA BAG**.
  Toca com a tela apagada e fora do app (notificação/tela de bloqueio). O globo roda numa WebView só nesta tela; o resto do app segue nativo.
  O app só toca o stream público de cada rádio (nada é baixado nem hospedado). Precisa de internet. Libera tráfego `http` (muitas rádios ainda não têm https).
- **Fitas e bags**: **fita = cada música do celular** (um cassete por música, lida direto do aparelho, sem importar) e **bag = playlist** de fitas e/ou rádios (uma bag desenhada e animada). A aba Músicas tem três modos: **FITAS**, **BAGS** e **RÁDIO**. Em cada fita, ⋯ → *Colocar na bag*; na bag dá para reordenar, tirar (com desfazer) e achar rádios no globo.
- **Backup sem escolher arquivo**: escolha uma pasta **uma vez** e o app guarda os dados lá sozinho; **Restaurar** é um toque. Enviar para outro app continua possível.
- **Importar músicas por três caminhos**: lista do celular, **uma pasta** (sem permissão de áudio) ou **arquivos** (agora o seletor mostra qualquer arquivo; filtramos MP3/M4A/etc. por extensão).
- **★ Josperd e ✿ Camila**: estrela e flor como símbolos dos personagens (perfil e escolha). No cartão inicial, **estrelinhas** que piscam para o Josperd e **florzinhas** para a Camila, em áreas livres, sem cobrir texto.

### Mais controle sobre a música
- **Tocar tudo / Aleatório** nas fitas e **Tocar / Aleatório** em cada bag; **volume** com barra e mudo; **velocidade** (0,75x a 1,5x); **timer para dormir** (15 a 60 min).
- Menu de cada fita (⋯): **tocar agora**, **colocar na bag** (a mesma fita pode estar em várias bags) e, para arquivos copiados, apagar a cópia do app.
- Telas pensadas também para celulares estreitos (320 dp): títulos e botões encolhem em vez de cortar; miniaturas dos exercícios maiores.

### Visual refeito (estilo "adesivo")
- Tipografia **Barlow Condensed + DM Sans** (OFL), botões e cartões com borda de tinta e **sombra dura que afunda ao tocar**, texturas, animações escalonadas.
- Botões com texto que **cabe na tela** (encolhe em vez de cortar).

### Mudanças
- Playlists agora se chamam **bags**; **fita** é a música. 3 abas: Início, Músicas (Fitas · Bags · Rádio) e Progresso.

## [1.2.0] — 2026-10-12

### App Android refeito
- **Interface nova, mais limpa**: **3 abas** (Início, Músicas, Progresso) em vez de 6. Ajustes e a coleção de ilustrações abrem em folhas
  a partir do perfil. Visual editorial mantido (cabeçalho azul-marinho, hero "VAI LÁ. FAZ VALER.", cartões rosa e azul com contorno), agora com
  **texturas** (pontos e listras), pôsteres inclinados que flutuam, contagem animada nas estatísticas, transições entre telas,
  botões com mola e anel de progresso.
- **Descanso só entre um exercício e outro.** Entre séries do mesmo exercício não há mais contagem, a não ser que você ligue em
  Ajustes → Descanso (entre exercícios: Sem/30/45/60/90/120/180 s; entre séries: Sem/15/30/45/60/90 s). O ajuste antigo vira "entre exercícios".
- **Fitas com as músicas do próprio celular, sem importar nem copiar** (permissão de leitura de áudio do Android; nada de foto/vídeo).
  Busca, seleção múltipla, **tirar da fita não apaga o arquivo** (com **Desfazer**), reordenar, várias fitas com a mesma música, fitas novas e
  renomear. "Escolher arquivos" continua existindo para o que não aparece na lista. Bibliotecas da versão anterior são migradas.
- **Zoom com os dedos de verdade** (gesture-handler + reanimated, na thread de UI): pinça centrada nos dedos, arrastar com limites,
  toque duplo, botões +/−/AJUSTAR; máximo 600%.
- Cassete animado (carretéis giram, a fita passa de um lado ao outro), controles da tela de bloqueio quando o sistema permite.
- Acabamento: confete no treino completo, equalizador na música tocando, segmentos de progresso que enchem, ícones das abas que saltam, brilhos no hero,
  "respiração" no cronômetro e no botão principal, faixa **Últimos 7 dias** no Progresso e texturas no cabeçalho e nos cartões.
  Tudo respeita **"remover animações"** do sistema (as animações em laço ficam paradas).
- Modo execução com a barra azul-marinho no topo (sempre abaixo da barra de status) e os botões do rodapé como antes: anterior, **CONCLUIR SÉRIE ✓** e próximo.
- Acessibilidade: o fundo some para leitores de tela quando o modo execução está aberto; papéis e estados também no navegador.
- Permissões enxutas: removido o microfone (que o `expo-audio` pedia por padrão) e as de foto/vídeo/janela sobreposta.

### Lógica compartilhada (`shared/logic.js`, com testes)
- `restPlan`, `normalizeRest`, e as operações de fita `tapeAdd/tapeRemove/tapeInsert/tapeMove/forgetTrack/resolveTape/nextTrackId/searchTracks`.
- Backup agora guarda `restExercise` e `restSet` (e continua lendo o `rest` antigo).

### Testes
- Interface do app reescrita (27 testes), incluindo **pinça e toque duplo com toques reais** simulados no Chromium e o caso "tirar da fita não apaga".
- 41 testes de lógica.

### Não verificado
- Reprodução, permissão de áudio, lista de músicas e segundo plano **em Android real** (o ambiente de desenvolvimento não tem aparelho).

## [1.1.1] — 2026-10-12

### Novo
- **Cartão "Baixe o app Android"** na página inicial do site e link **"Baixar o app"** na barra lateral (com versão e tamanho quando
  existe uma release com APK; escondidos no app instalado). A página `/baixar/` já tinha as instruções e o SHA-256.
- **README para visitantes** (com prints, links de site/download e como funcionam os avisos) e `docs/MANUTENCAO.md`.
- `scripts/bump-version.mjs`: sobe a versão nos 6 lugares de uma vez (o aviso de versão nova só dispara com número maior).
- **Zoom de verdade na ilustração** (site e app): toque na imagem do card (e das listas, da galeria e da janela de edição) para
  ampliar até 600% com **pinça**, **toque duplo**, **roda do mouse**, **arrastar** (respeita as bordas) e botões **+ / − / AJUSTAR**.
  Esc fecha só o zoom. No app o zoom abre por cima do modo execução e da edição.
- **Música no treino**: o modo execução mostra um **mini player** (faixa atual, fita, ⏮ ▶/Ⅱ ⏭) no card e no descanso, sem sair do treino.
  O app mostra o mesmo player compacto dentro do modo execução.

### Corrigido
- **APK (causa raiz 2)**: as 25 ilustrações de exercício do app eram **JPEG com extensão `.png`**; o `aapt2` do Android recusa isso
  ("AAPT: error: file failed to compile"). Os arquivos de `native/assets/exercicios/` foram renomeados para `.jpg` (formato real, nenhum
  pixel alterado); as chaves técnicas `*_loira.png` / `*_vinho.png` no código continuam as mesmas. `tests/verify.py` agora confere que
  a extensão de cada asset do app bate com o formato real. (No site os arquivos continuam com o nome antigo: navegador não liga.)
- **Workflow do APK**: `android-actions/setup-android@v3` falhava com "Failed to find package 'tools'". Agora usa o Android SDK que
  já vem no runner (`$ANDROID_HOME`) e aceita as licenças com `sdkmanager`.
- `setPointerCapture` com ponteiro inválido abortava o gesto; agora é protegido.

## [1.1.0] — 2026-10-12

### Novo
- **Modo Execução** (site e app): um card por exercício em tela cheia, botões para marcar **quantas séries você fez**
  (tocar em "3" registra 3; tocar de novo corrige), descanso em tela própria com **+15s**, **Pular** e **Editar tempo**,
  navegação entre exercícios, ajuda "como fazer", ajuste de séries na hora e tela de **Treino completo** que salva no histórico.
  Painel "Continuar · x% feito / Recomeçar" na ficha de cada treino.
- **Ilustração sempre inteira**: card, listas, galeria e janela de edição usam `contain` (as artes têm proporções 2:3, 3:4 e 4:5);
  o selo "JOSPERD / CAMILA" fica **abaixo** da arte; no modo execução, toque na imagem para ampliar.
- **Histórico detalhado**: volume por treino (séries × repetições × carga), detalhe por exercício, **recordes pessoais** e
  exportação em **CSV** (site e app). Treinos antigos (sem detalhe) continuam funcionando.
- **Backup validado** (JSON): importação rejeita arquivo fora do formato e ignora chaves perigosas (`__proto__`), limites por campo.
- **Página de download** (`/baixar/`): última versão, tamanho, **SHA-256**, instruções de instalação do APK e instalação do PWA.
- **GitHub Pages** (`.github/workflows/pages.yml`) e **APK standalone** com SHA-256 (`.github/workflows/android-apk.yml`).
- **Offline de verdade**: service worker novo (stale-while-revalidate), ilustrações e sons pré-carregados, suporte a `Range` de áudio.
- **PWA instalável**: ícones PNG 192/512/maskable (selo "MT" do site) e atalhos para Treino A, Treino B e Música.
- Player web: **Media Session** (título e controles na tela de bloqueio) e pedido de armazenamento persistente para as músicas.
- App: opção **manter a tela ligada** nos treinos (desligada por padrão), exportar/importar backup e planilha.
- Avisos de versão: usa a **maior** release (não a primeira da lista), entende pré-releases, oferece o link do APK; um commit novo
  continua **não** sendo "versão disponível".

### Corrigido
- App: `expo-audio` exigia o peer `expo-asset`, que não estava declarado; o npm instalou `expo-asset@57` (de outro SDK) e duplicou
  módulos nativos. Agora `expo-asset ~12.0.13` e `expo-constants ~18.0.14` estão declarados.
- Site: importar **vários arquivos de música de uma vez** só importava o primeiro (a `FileList` era esvaziada antes do fim do laço).
- Site: o player cobria os botões **+15s / PULAR** do cronômetro; o aviso "Série marcada" ficava atrás do menu; em celulares a arte
  do exercício invadia o início do texto (coluna de 85 px para arte de 98 px).
- Site: o aviso (toast) invisível continuava interceptando toques e bloqueava botões atrás dele.
- Site: o cronômetro recriava os botões a cada segundo (cliques perdidos); a janela de edição não gerenciava foco (agora entra no
  botão fechar, prende o Tab e devolve o foco).
- Site: dependência do Google Fonts (quebrava a tipografia offline e enviava o IP a terceiros); agora Barlow Condensed e DM Sans
  (licença OFL) são servidas localmente. Erro 404 da Le Cartoonie (arquivo propositalmente ausente) removido.
- Site: importação de backup descartava o repositório e a preferência de avisos.
- App: "Verificar atualização agora" não fazia nada com os avisos desativados; cronômetro cobria o player; botões de série com
  29 px (agora 38 px); hero cortava "FAZ VALER."; "repetir" não repetia uma fita de uma única faixa; não havia como apagar
  músicas importadas; sem rótulos de acessibilidade nos controles.
- **APK**: `assembleDebug` gera um APK **sem o JavaScript embutido** (exige servidor Metro) e abriria com tela vermelha. O workflow
  agora compila `assembleRelease` (standalone, assinado com a chave de depuração do template) e confere o pacote com `apksigner` e `aapt2`.

### Infraestrutura
- Lógica pura compartilhada em `shared/logic.js` (cópias sincronizadas por `scripts/sync-shared.mjs`, conferidas no CI).
- Testes: 29 unitários, 41 de ponta a ponta do site (Chromium), 16 da interface do app (react-native-web), verificações estruturais
  e varredura de segredos. CI em três jobs.

## [1.0.1]
Versão recebida: site/PWA, app Expo SDK 54, Modo Música com fitas e crossfade, biblioteca de sons opcional (Suave, Arcade, Minimal),
avisos de versão pelo GitHub.
