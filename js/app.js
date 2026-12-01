/**
 * PACK Bônus Interativo — Química Orgânica: Funções, Propriedades e Aplicações
 * Projeto Pré-Enem Digit@l MT (SEDUC-MT)
 * Motor ES6+ puro (sem dependências externas), WCAG 2.1 AA e Telemetria xAPI/LGPD.
 */

(function () {
  'use strict';

  /* =========================================================================
     1. BANCO DE QUESTÕES COMENTADO (8 ITENS TRI — COM SVGs INLINE ORIGINAIS)
     ========================================================================= */
  const QUESTIONS = [
    {
      id: 'QUI-S5-01',
      origin: 'Item Autoral (Banco 5ª Semana SEDUC-MT)',
      tri: 'Fácil',
      skill: 'C7 – H24',
      topic: 'Identificação de funções orgânicas oxigenadas e nitrogenadas em fármacos',
      stem: 'O paracetamol (acetaminofeno) é um dos fármacos analgésicos e antitérmicos mais consumidos no mundo. Sua estrutura química é constituída por um anel benzênico que apresenta, na posição para (posições 1 e 4), dois grupos substituintes distintos: uma hidroxila (–OH) ligada diretamente ao carbono do anel aromático e um grupo acetamida (–NH–CO–CH₃), caracterizado pelo átomo de nitrogênio ligado diretamente a uma carbonila.',
      svg: `
        <svg viewBox="0 0 460 175" role="img" aria-label="Fórmula estrutural plana do paracetamol destacando hidroxila ligada ao anel benzênico e grupo acetamida" class="responsive-svg">
          <rect x="0" y="0" width="460" height="175" rx="10" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="230" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#0B3D91">Estrutura Molecular do Paracetamol (Acetaminofeno — C₈H₉NO₂)</text>
          <!-- Hidroxila -->
          <rect x="34" y="72" width="54" height="32" rx="6" fill="#ECFDF5" stroke="#0E6B47" stroke-dasharray="4 2"/>
          <text x="61" y="93" text-anchor="middle" font-size="14" font-weight="700" fill="#065F46">HO</text>
          <line x1="88" y1="88" x2="122" y2="88" stroke="#1F2937" stroke-width="2.4"/>
          <!-- Anel Benzênico -->
          <polygon points="122,88 144,58 182,58 204,88 182,118 144,118" fill="none" stroke="#1F2937" stroke-width="2.4"/>
          <circle cx="163" cy="88" r="19" fill="none" stroke="#0B3D91" stroke-width="1.8"/>
          <!-- Ligação para grupo acetamida -->
          <line x1="204" y1="88" x2="246" y2="88" stroke="#1F2937" stroke-width="2.4"/>
          <rect x="242" y="38" width="184" height="74" rx="8" fill="#EFF6FF" stroke="#1D4ED8" stroke-dasharray="4 2"/>
          <text x="268" y="93" text-anchor="middle" font-size="14" font-weight="700" fill="#5B21B6">NH</text>
          <line x1="286" y1="88" x2="318" y2="88" stroke="#1F2937" stroke-width="2.4"/>
          <text x="330" y="93" text-anchor="middle" font-size="14" font-weight="700" fill="#1F2937">C</text>
          <line x1="327" y1="77" x2="327" y2="57" stroke="#DC2626" stroke-width="2.2"/>
          <line x1="333" y1="77" x2="333" y2="57" stroke="#DC2626" stroke-width="2.2"/>
          <text x="330" y="53" text-anchor="middle" font-size="14" font-weight="700" fill="#DC2626">O</text>
          <line x1="342" y1="88" x2="374" y2="88" stroke="#1F2937" stroke-width="2.4"/>
          <text x="398" y="93" text-anchor="middle" font-size="14" font-weight="700" fill="#1F2937">CH₃</text>
          <!-- Legendas -->
          <text x="95" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065F46">Grupo 1: –OH ligado ao anel aromático</text>
          <text x="334" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E3A8A">Grupo 2: –NH–C(=O)–CH₃</text>
        </svg>
      `,
      command: 'Quais são as duas funções orgânicas presentes na molécula do paracetamol?',
      options: {
        A: 'Álcool e amina.',
        B: 'Fenol e amida.',
        C: 'Ácido carboxílico e amina.',
        D: 'Éter e nitrila.',
        E: 'Cetona e álcool.'
      },
      answer: 'B',
      steps: [
        '1. Analise a hidroxila (–OH) à esquerda: ela está ligada diretamente a um carbono sp² do anel benzênico (aromático), caracterizando a função FENOL (e não álcool).',
        '2. Analise o grupo nitrogenado à direita (–NH–C(=O)–CH₃): o átomo de nitrogênio está ligado diretamente ao carbono de uma carbonila (C=O), definindo a função AMIDA.',
        '3. Portanto, as duas funções orgânicas presentes no paracetamol são fenol e amida (alternativa B).'
      ],
      distractors: {
        A: 'Incorreta: confunde fenol com álcool (que exige –OH ligado a carbono saturado sp³) e confunde amida com amina (que não possui carbonila diretamente ligada ao nitrogênio).',
        B: 'CORRETA: a hidroxila ligada diretamente ao anel benzênico caracteriza fenol, e o nitrogênio ligado diretamente à carbonila caracteriza amida.',
        C: 'Incorreta: não há grupo carboxila (–COOH) na molécula e o grupo nitrogenado é uma amida, não uma amina.',
        D: 'Incorreta: não existe átomo de oxigênio entre dois carbonos (éter) nem grupo ciano (–C≡N, nitrila).',
        E: 'Incorreta: fragmenta indevidamente a amida chamando a carbonila de cetona (que exige carbonila entre dois carbonos) e classifica erroneamente o grupo fenólico como álcool.'
      }
    },
    {
      id: 'QUI-S5-03',
      origin: 'Item Autoral (Banco 5ª Semana SEDUC-MT — Adaptado)',
      tri: 'Fácil',
      skill: 'C5 – H18',
      topic: 'Polaridade molecular, forças intermoleculares e ação micelar de tensoativos',
      stem: 'Ao lavar uma panela engordurada com óleo de soja — ou limpar a oleosidade natural do couro cabeludo com shampoo — percebe-se que a água pura não dissolve o óleo, formando fases separadas. Contudo, ao adicionar um tensoativo (detergente ou shampoo), a gordura é facilmente removida no enxágue, conforme ilustrado no esquema molecular abaixo.',
      svg: `
        <svg viewBox="0 0 460 185" role="img" aria-label="Esquema vetorial da estrutura anfifílica de um tensoativo formando micela ao redor de uma gotícula de gordura em água" class="responsive-svg">
          <rect x="0" y="0" width="460" height="185" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
          <text x="230" y="21" text-anchor="middle" font-size="12" font-weight="700" fill="#0B3D91">Ação Anfifílica e Formação de Micela em Meio Aquoso</text>
          <!-- Molécula isolada -->
          <text x="108" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#374151">Molécula de Tensoativo</text>
          <polyline points="26,95 42,83 58,95 74,83 90,95 106,83 122,95 138,83" fill="none" stroke="#B45309" stroke-width="3"/>
          <circle cx="154" cy="88" r="14" fill="#0B3D91"/>
          <text x="154" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">–SO₃⁻</text>
          <text x="78" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400E">Cauda apolar</text>
          <text x="78" y="135" text-anchor="middle" font-size="9" fill="#4B5563">(cadeia carbônica)</text>
          <text x="154" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B3D91">Cabeça polar</text>
          <text x="154" y="135" text-anchor="middle" font-size="9" fill="#4B5563">(iônica/hidrofílica)</text>

          <!-- Seta -->
          <line x1="188" y1="88" x2="232" y2="88" stroke="#0E6B47" stroke-width="2.4"/>
          <polygon points="232,83 242,88 232,93" fill="#0E6B47"/>
          <text x="212" y="79" text-anchor="middle" font-size="9" font-weight="700" fill="#0E6B47">Em água</text>

          <!-- Micela -->
          <rect x="255" y="36" width="188" height="136" rx="10" fill="#E0F2FE" stroke="#7DD3FC"/>
          <text x="349" y="52" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369A1">Meio Aquoso (H₂O — Polar)</text>
          <circle cx="349" cy="108" r="24" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
          <text x="349" y="112" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400E">Óleo</text>
          <!-- Tensoativos radiais -->
          <line x1="349" y1="68" x2="349" y2="85" stroke="#B45309" stroke-width="2.5"/><circle cx="349" cy="64" r="6" fill="#0B3D91"/>
          <line x1="349" y1="131" x2="349" y2="148" stroke="#B45309" stroke-width="2.5"/><circle cx="349" cy="152" r="6" fill="#0B3D91"/>
          <line x1="309" y1="108" x2="326" y2="108" stroke="#B45309" stroke-width="2.5"/><circle cx="305" cy="108" r="6" fill="#0B3D91"/>
          <line x1="372" y1="108" x2="389" y2="108" stroke="#B45309" stroke-width="2.5"/><circle cx="393" cy="108" r="6" fill="#0B3D91"/>
          <line x1="320" y1="80" x2="332" y2="92" stroke="#B45309" stroke-width="2.5"/><circle cx="317" cy="77" r="6" fill="#0B3D91"/>
          <line x1="378" y1="80" x2="366" y2="92" stroke="#B45309" stroke-width="2.5"/><circle cx="381" cy="77" r="6" fill="#0B3D91"/>
          <line x1="320" y1="136" x2="332" y2="124" stroke="#B45309" stroke-width="2.5"/><circle cx="317" cy="139" r="6" fill="#0B3D91"/>
          <line x1="378" y1="136" x2="366" y2="124" stroke="#B45309" stroke-width="2.5"/><circle cx="381" cy="139" r="6" fill="#0B3D91"/>
        </svg>
      `,
      command: 'A eficiência do tensoativo na remoção de gorduras em meio aquoso explica-se pela estrutura anfifílica de suas moléculas, que apresentam:',
      options: {
        A: 'Uma longa cadeia carbônica apolar que interage com a gordura por forças de dispersão de London e uma extremidade polar/iônica que interage com a água, formando micelas.',
        B: 'Apenas grupos altamente polares capazes de romper as ligações covalentes das moléculas de óleo e transformá-las em água.',
        C: 'Estrutura totalmente apolar que dissolve a água por ligações de hidrogênio e precipita a gordura no fundo do recipiente.',
        D: 'Capacidade de neutralizar o óleo de soja por meio de uma reação ácido-base instantânea em temperatura ambiente.',
        E: 'Ligações metálicas em sua extremidade hidrofóbica que atraem magneticamente as moléculas de gordura para longe da água.'
      },
      answer: 'A',
      steps: [
        '1. Observe no esquema as duas regiões do tensoativo: uma cauda carbônica longa (apolar/lipofílica) e uma cabeça iônica –SO₃⁻ (polar/hidrofílica).',
        '2. Na micela, as caudas apolares voltam-se para o núcleo oleoso (interagindo por dispersão de London) enquanto as cabeças polares ficam voltadas para a água (interações íon-dipolo).',
        '3. Essa organização emulsifica o óleo sem reação química destrutiva, permitindo o arraste no enxágue (alternativa A).'
      ],
      distractors: {
        A: 'CORRETA: descreve com precisão o caráter anfifílico, os tipos de interações intermoleculares envolvidos e a formação de micelas.',
        B: 'Incorreta: detergentes atuam por emulsificação física (forças intermoleculares) e não rompem ligações covalentes para converter óleo em água.',
        C: 'Incorreta: substâncias totalmente apolares são hidrofóbicas e incapazes de formar ligações de hidrogênio com a água.',
        D: 'Incorreta: óleos vegetais (triglicerídeos) não sofrem neutralização ácido-base instantânea com detergentes neutros.',
        E: 'Incorreta: tensoativos são compostos orgânicos moleculares/iônicos e não possuem ligações metálicas nem atração magnética sobre lipídios.'
      }
    },
    {
      id: 'QUI-B-03',
      origin: 'Item Autoral (PACK Bônus SEDUC-MT)',
      tri: 'Fácil',
      skill: 'C7 – H24 / C5 – H18',
      topic: 'Funções orgânicas mistas e controle de pH na saúde (ácido lático)',
      stem: 'Para preservar a microbiota protetora (Lactobacillus) e prevenir infecções fúngicas ou bacterianas, sabonetes íntimos são formulados com ácido lático (ácido 2-hidroxipropanoico), mantendo o pH fisiológico entre 3,8 e 4,5. Diferentemente de sabonetes em barra comuns (alcalinos), a molécula de ácido lático apresenta dois grupos funcionais oxigenados distintos em sua cadeia de três carbonos, conforme representado abaixo.',
      svg: `
        <svg viewBox="0 0 460 165" role="img" aria-label="Fórmula estrutural do ácido lático com destaque para hidroxila alcoólica e grupo carboxila e barra de pH fisiológico" class="responsive-svg">
          <rect x="0" y="0" width="460" height="165" rx="10" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="230" y="21" text-anchor="middle" font-size="12" font-weight="700" fill="#0B3D91">Ácido Lático (C₃H₆O₃) e Faixa de pH Fisiológico</text>
          <!-- Fórmula -->
          <text x="58" y="88" text-anchor="middle" font-size="14" font-weight="700" fill="#1F2937">H₃C</text>
          <line x1="78" y1="83" x2="108" y2="83" stroke="#1F2937" stroke-width="2.4"/>
          <text x="120" y="88" text-anchor="middle" font-size="14" font-weight="700" fill="#1F2937">CH</text>
          <!-- OH no carbono 2 -->
          <line x1="120" y1="95" x2="120" y2="117" stroke="#0E6B47" stroke-width="2.4"/>
          <rect x="98" y="118" width="44" height="24" rx="5" fill="#ECFDF5" stroke="#0E6B47"/>
          <text x="120" y="135" text-anchor="middle" font-size="13" font-weight="700" fill="#065F46">OH</text>
          <!-- Ligação ao COOH -->
          <line x1="135" y1="83" x2="172" y2="83" stroke="#1F2937" stroke-width="2.4"/>
          <rect x="172" y="34" width="96" height="72" rx="8" fill="#FEF2F2" stroke="#DC2626" stroke-dasharray="4 2"/>
          <text x="190" y="88" text-anchor="middle" font-size="14" font-weight="700" fill="#1F2937">C</text>
          <line x1="187" y1="74" x2="187" y2="55" stroke="#DC2626" stroke-width="2.2"/>
          <line x1="193" y1="74" x2="193" y2="55" stroke="#DC2626" stroke-width="2.2"/>
          <text x="190" y="51" text-anchor="middle" font-size="14" font-weight="700" fill="#DC2626">O</text>
          <line x1="201" y1="83" x2="225" y2="83" stroke="#DC2626" stroke-width="2.2"/>
          <text x="245" y="88" text-anchor="middle" font-size="14" font-weight="700" fill="#DC2626">OH</text>
          <!-- Barra de pH -->
          <rect x="292" y="45" width="150" height="96" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
          <text x="367" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1F2937">Escala Comparativa de pH</text>
          <rect x="306" y="76" width="54" height="22" rx="4" fill="#DCFCE7" stroke="#0E6B47"/>
          <text x="333" y="91" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065F46">3,8 – 4,5</text>
          <text x="333" y="114" text-anchor="middle" font-size="8.5" fill="#065F46">Íntimo (Ác. Lático)</text>
          <rect x="372" y="76" width="56" height="22" rx="4" fill="#FEE2E2" stroke="#DC2626"/>
          <text x="400" y="91" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991B1B">9,0 – 10,5</text>
          <text x="400" y="114" text-anchor="middle" font-size="8.5" fill="#991B1B">Sabonete Comum</text>
        </svg>
      `,
      command: 'As funções orgânicas presentes no ácido lático e o papel químico desempenhado por seu grupo ionizável na formulação do sabonete íntimo são, respectivamente:',
      options: {
        A: 'Aldeído e fenol; neutralizar a acidez da pele elevando o pH para valores acima de 9,0.',
        B: 'Cetona e éter; formar barreira hidrofóbica insolúvel em água.',
        C: 'Álcool e ácido carboxílico; liberar íons H⁺ de forma controlada, mantendo o meio levemente ácido.',
        D: 'Éster e álcool; reagir com a água formando base forte (NaOH) durante o banho.',
        E: 'Ácido carboxílico e enol; oxidar completamente as bactérias benéficas da mucosa.'
      },
      answer: 'C',
      steps: [
        '1. Identifique o grupo –OH no carbono central (C2): como esse carbono faz apenas ligações simples (saturado sp³), trata-se da função ÁLCOOL.',
        '2. Identifique o grupo –COOH na extremidade (C1): a presença simultânea de C=O e –OH no mesmo carbono define a função ÁCIDO CARBOXÍLICO.',
        '3. Como ácido orgânico fraco, o grupo –COOH ioniza-se parcialmente em água liberando H⁺ e mantendo o pH na faixa protetora de 3,8 a 4,5 (alternativa C).'
      ],
      distractors: {
        A: 'Incorreta: não há grupo aldeído (–CHO) nem anel aromático (fenol), e a função do ácido lático é manter o pH ácido, não elevá-lo acima de 9.',
        B: 'Incorreta: a carbonila está ligada a –OH (carboxila, não cetona), não há oxigênio entre carbonos (éter) e o ácido lático é altamente hidrossolúvel.',
        C: 'CORRETA: reconhece corretamente álcool + ácido carboxílico e associa a ionização parcial da carboxila à manutenção da acidez fisiológica.',
        D: 'Incorreta: não há função éster (–COO–R’) nem formação de base forte NaOH em contato com a água.',
        E: 'Incorreta: não existe carbono com ligação dupla ligado a –OH (enol), e o ácido lático preserva os Lactobacillus, não os destrói.'
      }
    },
    {
      id: 'QUI-B-04',
      origin: 'Item Autoral (PACK Bônus SEDUC-MT)',
      tri: 'Médio',
      skill: 'C5 – H18 / C2 – H6',
      topic: 'Forças intermoleculares, volatilidade e interpretação de curvas de evaporação em perfumes',
      stem: 'Na perfumaria, a duração de uma fragrância na pele depende da volatilidade de suas moléculas aromáticas. Em um ensaio laboratorial a 36 °C (temperatura média da pele humana), mediu-se a massa residual de duas substâncias aplicadas em quantidades iguais: o limoneno (nota cítrica de saída) e a vanilina (nota doce de fundo). Os dados obtidos e as fórmulas estruturais estão apresentados no gráfico a seguir.',
      svg: `
        <svg viewBox="0 0 460 220" role="img" aria-label="Gráfico comparando massa residual na pele ao longo de 8 horas para vanilina e limoneno, acompanhado de suas propriedades" class="responsive-svg">
          <rect x="0" y="0" width="460" height="220" rx="10" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="230" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0B3D91">Massa Residual na Pele (%) vs. Tempo a 36 °C — Perfumaria</text>
          <!-- Eixos -->
          <line x1="58" y1="176" x2="278" y2="176" stroke="#1F2937" stroke-width="2"/>
          <line x1="58" y1="38" x2="58" y2="176" stroke="#1F2937" stroke-width="2"/>
          <!-- Grade Y -->
          <line x1="58" y1="48" x2="274" y2="48" stroke="#E5E7EB" stroke-dasharray="3 3"/>
          <line x1="58" y1="112" x2="274" y2="112" stroke="#E5E7EB" stroke-dasharray="3 3"/>
          <text x="50" y="52" text-anchor="end" font-size="9.5" fill="#374151">100%</text>
          <text x="50" y="116" text-anchor="end" font-size="9.5" fill="#374151">50%</text>
          <text x="50" y="179" text-anchor="end" font-size="9.5" fill="#374151">0%</text>
          <!-- Ticks X -->
          <text x="58" y="191" text-anchor="middle" font-size="9.5" fill="#374151">0h</text>
          <text x="112" y="191" text-anchor="middle" font-size="9.5" fill="#374151">2h</text>
          <text x="166" y="191" text-anchor="middle" font-size="9.5" fill="#374151">4h</text>
          <text x="220" y="191" text-anchor="middle" font-size="9.5" fill="#374151">6h</text>
          <text x="274" y="191" text-anchor="middle" font-size="9.5" fill="#374151">8h</text>
          <text x="168" y="209" text-anchor="middle" font-size="10" font-weight="700" fill="#1F2937">Tempo após aplicação (horas)</text>

          <!-- Curva Vanilina (evaporação lenta) -->
          <path d="M 58 48 Q 160 66 274 96" fill="none" stroke="#0B3D91" stroke-width="3"/>
          <circle cx="58" cy="48" r="3.5" fill="#0B3D91"/><circle cx="166" cy="70" r="3.5" fill="#0B3D91"/><circle cx="274" cy="96" r="3.5" fill="#0B3D91"/>
          <text x="218" y="75" font-size="10" font-weight="700" fill="#0B3D91">Vanilina (62% em 8h)</text>

          <!-- Curva Limoneno (evaporação rápida) -->
          <path d="M 58 48 Q 95 142 166 171 L 274 175" fill="none" stroke="#D97706" stroke-width="3" stroke-dasharray="6 3"/>
          <circle cx="112" cy="144" r="3.5" fill="#D97706"/><circle cx="166" cy="171" r="3.5" fill="#D97706"/>
          <text x="130" y="156" font-size="10" font-weight="700" fill="#92400E">Limoneno (&lt;5% em 4h)</text>

          <!-- Quadro comparativo -->
          <rect x="292" y="38" width="156" height="142" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
          <text x="370" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#0B3D91">Dados Moleculares</text>
          <text x="302" y="75" font-size="9.5" font-weight="700" fill="#92400E">Limoneno (C₁₀H₁₆)</text>
          <text x="302" y="89" font-size="8.8" fill="#374151">• Hidrocarboneto (apolar)</text>
          <text x="302" y="102" font-size="8.8" fill="#374151">• PE = 176 °C | M = 136 g/mol</text>
          <line x1="302" y1="112" x2="438" y2="112" stroke="#CBD5E1"/>
          <text x="302" y="128" font-size="9.5" font-weight="700" fill="#0B3D91">Vanilina (C₈H₈O₃)</text>
          <text x="302" y="142" font-size="8.8" fill="#374151">• Fenol + Aldeído + Éter</text>
          <text x="302" y="155" font-size="8.8" fill="#374151">• PE = 285 °C | M = 152 g/mol</text>
          <text x="302" y="169" font-size="8.8" fill="#0E6B47">• Forma ligações de H</text>
        </svg>
      `,
      command: 'Com base no gráfico e nos dados moleculares, a maior permanência da vanilina na pele em relação ao limoneno deve-se principalmente ao fato de a vanilina apresentar:',
      options: {
        A: 'Menor ponto de ebulição e maior pressão de vapor, o que dificulta sua passagem para o estado gasoso.',
        B: 'Cadeia exclusivamente apolar com ligações iônicas entre seus átomos de carbono e oxigênio.',
        C: 'Maior número de átomos de carbono na molécula, impedindo sua interação com o oxigênio do ar.',
        D: 'Grupos oxigenados polares capazes de realizar ligações de hidrogênio e interações dipolo-dipolo mais intensas, reduzindo sua volatilidade.',
        E: 'Forças de dispersão de London mais fracas que as do limoneno, favorecendo sua fixação imediata.'
      },
      answer: 'D',
      steps: [
        '1. Leia o gráfico: após 4 horas, menos de 5% do limoneno permanece na pele (alta volatilidade), enquanto após 8 horas ainda restam cerca de 62% da vanilina (baixa volatilidade).',
        '2. Compare os dados moleculares: o limoneno é um hidrocarboneto apolar (só interações de London, PE = 176 °C); já a vanilina possui grupos fenol (–OH), aldeído (–CHO) e éter (–OCH₃), realizando ligações de hidrogênio e dipolo-dipolo (PE = 285 °C).',
        '3. Interações intermoleculares mais fortes exigem mais energia para a vaporização, reduzindo a volatilidade e prolongando o aroma (alternativa D).'
      ],
      distractors: {
        A: 'Incorreta: inverte a relação física — a vanilina tem MAIOR ponto de ebulição (285 °C vs 176 °C) e MENOR pressão de vapor.',
        B: 'Incorreta: a vanilina é uma molécula polar (não apolar) e todas as suas ligações intramoleculares são covalentes, não iônicas.',
        C: 'Incorreta: erro de leitura direta dos dados — o limoneno (C₁₀) tem mais carbonos que a vanilina (C₈), e a fixação não decorre de bloqueio ao O₂.',
        D: 'CORRETA: relaciona rigorosamente os grupos funcionais polares da vanilina às ligações de hidrogênio/dipolo-dipolo e à consequente menor volatilidade.',
        E: 'Incorreta: interações mais fracas aumentariam a evaporação (volatilidade), fazendo o perfume sumir mais rápido, e não durar mais.'
      }
    },
    {
      id: 'QUI-S5-06',
      origin: 'Item Autoral (Banco 5ª Semana SEDUC-MT)',
      tri: 'Médio',
      skill: 'C7 – H25',
      topic: 'Produção de biodiesel de soja em Mato Grosso por transesterificação',
      stem: 'Mato Grosso é o maior produtor nacional de soja, cuja extração de óleo vegetal abastece grande parte das usinas brasileiras de biodiesel. No processo industrial convencional ilustrado abaixo, o óleo de soja — constituído predominantemente por triglicerídeos (triésteres de ácidos graxos com glicerol) — reage com um álcool de cadeia curta (metanol ou etanol) na presença de catalisador básico (NaOH ou KOH), gerando biodiesel e glicerol como coproduto de valor comercial.',
      svg: `
        <svg viewBox="0 0 460 175" role="img" aria-label="Esquema químico da transesterificação do óleo de soja com álcool formando biodiesel e glicerol" class="responsive-svg">
          <rect x="0" y="0" width="460" height="175" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
          <text x="230" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0B3D91">Rota Industrial do Biodiesel de Soja (Biorrefinaria MT)</text>
          <!-- Triglicerídeo -->
          <rect x="12" y="38" width="124" height="114" rx="8" fill="#FEF3C7" stroke="#D97706"/>
          <text x="74" y="55" text-anchor="middle" font-size="10" font-weight="700" fill="#92400E">Triglicerídeo (Óleo)</text>
          <text x="74" y="78" text-anchor="middle" font-size="9.5" font-family="monospace" fill="#1F2937">CH₂–O–CO–R₁</text>
          <text x="74" y="96" text-anchor="middle" font-size="9.5" font-family="monospace" fill="#1F2937">CH –O–CO–R₂</text>
          <text x="74" y="114" text-anchor="middle" font-size="9.5" font-family="monospace" fill="#1F2937">CH₂–O–CO–R₃</text>
          <text x="74" y="139" text-anchor="middle" font-size="9" font-weight="700" fill="#92400E">(Triéster graxo)</text>

          <text x="148" y="98" text-anchor="middle" font-size="16" font-weight="700" fill="#1F2937">+</text>

          <!-- Álcool -->
          <rect x="160" y="64" width="66" height="58" rx="8" fill="#EFF6FF" stroke="#2563EB"/>
          <text x="193" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#1E3A8A">3 R'–OH</text>
          <text x="193" y="100" text-anchor="middle" font-size="8.8" fill="#374151">Metanol ou</text>
          <text x="193" y="112" text-anchor="middle" font-size="8.8" fill="#374151">Etanol</text>

          <!-- Seta com catalisador -->
          <line x1="230" y1="93" x2="278" y2="93" stroke="#0E6B47" stroke-width="2.5"/>
          <polygon points="278,88 288,93 278,98" fill="#0E6B47"/>
          <text x="256" y="83" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0E6B47">NaOH / KOH</text>
          <text x="256" y="108" text-anchor="middle" font-size="8.2" fill="#4B5563">(catalisador)</text>

          <!-- Produtos -->
          <rect x="292" y="38" width="156" height="52" rx="8" fill="#ECFDF5" stroke="#0E6B47" stroke-width="1.8"/>
          <text x="370" y="57" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065F46">3 R–COO–R' (Biodiesel)</text>
          <text x="370" y="75" text-anchor="middle" font-size="9" fill="#374151">Monoésteres metílicos/etílicos</text>

          <rect x="292" y="100" width="156" height="52" rx="8" fill="#FFFFFF" stroke="#0B3D91"/>
          <text x="370" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="#0B3D91">+ Glicerol (C₃H₈O₃)</text>
          <text x="370" y="136" text-anchor="middle" font-size="9" font-family="monospace" fill="#374151">HOCH₂–CH(OH)–CH₂OH</text>
        </svg>
      `,
      command: 'A reação química utilizada nessa rota industrial e a função orgânica característica das moléculas que compõem o biodiesel são, respectivamente:',
      options: {
        A: 'Saponificação e sal orgânico.',
        B: 'Esterificação e ácido carboxílico.',
        C: 'Hidrogenação catalítica e hidrocarboneto.',
        D: 'Polimerização por condensação e poliamida.',
        E: 'Transesterificação e éster.'
      },
      answer: 'E',
      steps: [
        '1. Analise os reagentes no esquema: parte-se de um triéster (triglicerídeo do óleo de soja) reagindo com um álcool (3 R’–OH).',
        '2. Analise os produtos: formam-se 3 moléculas de R–COO–R’ (novos ésteres de cadeia mais fluida, que constituem o biodiesel) e glicerol.',
        '3. A conversão de um éster em outro éster por reação com álcool denomina-se TRANSESTERIFICAÇÃO, e o biodiesel pertence à função ÉSTER (alternativa E).'
      ],
      distractors: {
        A: 'Incorreta: saponificação é a hidrólise alcalina em meio aquoso que forma sabão (sal orgânico), reação secundária indesejada na produção de biodiesel.',
        B: 'Incorreta: esterificação ocorre entre ácido carboxílico livre e álcool (não entre triéster e álcool), e o biodiesel não é um ácido carboxílico.',
        C: 'Incorreta: hidrogenação catalítica satura ligações duplas (como na produção de margarina), não clivando o triglicerídeo em biodiesel.',
        D: 'Incorreta: o processo quebra uma molécula maior em moléculas menores e mais fluidas, o oposto de uma polimerização; tampouco envolve nitrogênio (poliamida).',
        E: 'CORRETA: identifica com exatidão a rota de transesterificação e a função orgânica éster das moléculas do biodiesel.'
      }
    },
    {
      id: 'QUI-B-06',
      origin: 'Item Autoral (PACK Bônus SEDUC-MT)',
      tri: 'Médio',
      skill: 'C2 – H5 / H6 & C5 – H17',
      topic: 'Fotodegradação de filtros solares orgânicos e interpretação de gráficos espectroscópicos',
      stem: 'Protetores solares químicos empregam compostos orgânicos com anéis aromáticos e duplas ligações conjugadas (como a avobenzona, que absorve radiação UVA entre 320 e 400 nm). Em um teste de fotoestabilidade sob irradiância solar típica do Centro-Oeste brasileiro, sem imersão em água, registrou-se a absorbância UV de uma película de filtro solar orgânico nos instantes 0 h, 1 h, 2 h e 4 h, obtendo-se o gráfico abaixo.',
      svg: `
        <svg viewBox="0 0 460 215" role="img" aria-label="Gráfico da absorbância UVA (355 nm) de um filtro solar orgânico diminuindo com o tempo de exposição solar de 0 a 4 horas" class="responsive-svg">
          <rect x="0" y="0" width="460" height="215" rx="10" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="230" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0B3D91">Absorbância UVA (355 nm) vs. Tempo de Exposição Solar (Sem Água)</text>
          <!-- Eixos -->
          <line x1="62" y1="168" x2="288" y2="168" stroke="#1F2937" stroke-width="2"/>
          <line x1="62" y1="38" x2="62" y2="168" stroke="#1F2937" stroke-width="2"/>
          <!-- Limiar mínimo de proteção segura -->
          <line x1="62" y1="108" x2="286" y2="108" stroke="#DC2626" stroke-width="1.6" stroke-dasharray="5 3"/>
          <text x="284" y="103" text-anchor="end" font-size="8.8" font-weight="700" fill="#DC2626">Limiar mínimo eficaz (Abs = 0,60)</text>
          <!-- Barras -->
          <rect x="82" y="48" width="36" height="120" rx="4" fill="#0B3D91"/>
          <text x="100" y="43" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B3D91">1,20</text>
          <text x="100" y="182" text-anchor="middle" font-size="9.5" fill="#1F2937">0 h</text>

          <rect x="136" y="72" width="36" height="96" rx="4" fill="#2563EB"/>
          <text x="154" y="67" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1D4ED8">0,96</text>
          <text x="154" y="182" text-anchor="middle" font-size="9.5" fill="#1F2937">1 h</text>

          <rect x="190" y="106" width="36" height="62" rx="4" fill="#D97706"/>
          <text x="208" y="101" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400E">0,62</text>
          <text x="208" y="182" text-anchor="middle" font-size="9.5" fill="#1F2937">2 h</text>

          <rect x="244" y="138" width="36" height="30" rx="4" fill="#DC2626"/>
          <text x="262" y="133" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991B1B">0,30</text>
          <text x="262" y="182" text-anchor="middle" font-size="9.5" fill="#1F2937">4 h</text>

          <text x="175" y="201" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1F2937">Tempo sob radiação solar direta</text>

          <!-- Painel de dados -->
          <rect x="302" y="38" width="146" height="145" rx="8" fill="#FEF3C7" stroke="#F59E0B"/>
          <text x="375" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#92400E">Mecanismo UV</text>
          <text x="310" y="76" font-size="8.8" fill="#1F2937">1. Forma Enol (conjugada)</text>
          <text x="310" y="90" font-size="8.8" fill="#065F46">   Absorve UVA (355 nm)</text>
          <text x="310" y="110" font-size="8.8" fill="#1F2937">2. Fótons UV contínuos:</text>
          <text x="310" y="124" font-size="8.8" fill="#991B1B">   Fotoisomerização para</text>
          <text x="310" y="138" font-size="8.8" fill="#991B1B">   Dicetona / fotodegradação</text>
          <text x="310" y="158" font-size="8.8" font-weight="700" fill="#92400E">&rarr; Perda de 50% em ~2h!</text>
        </svg>
      `,
      command: 'A análise do gráfico e do comportamento químico do filtro orgânico justifica a recomendação dermatológica de reaplicação a cada 2 horas, mesmo fora da água, porque nesse intervalo:',
      options: {
        A: 'A absorbância UV cai para cerca de metade do valor inicial, aproximando-se do limiar mínimo eficaz devido à fotoisomerização e fotodegradação das moléculas orgânicas.',
        B: 'O filtro solar evapora integralmente nos primeiros 15 minutos, tornando a proteção nula antes de 1 hora.',
        C: 'A radiação UVA transforma o protetor solar em ácido sulfúrico na epiderme, exigindo neutralização química.',
        D: 'A absorbância aumenta com o tempo de exposição, bloqueando a síntese de vitamina D após 2 horas.',
        E: 'As moléculas orgânicas sofrem fusão nuclear ao absorver fótons UV, perdendo massa rapidamente.'
      },
      answer: 'A',
      steps: [
        '1. Leia os valores no gráfico: em 0 h a absorbância é 1,20; em 2 h cai para 0,62 (queda de ~48%, quase metade), ficando exatamente no limite da linha vermelha de eficácia mínima (0,60). Em 4 h cai para 0,30 (insuficiente).',
        '2. Relacione ao mecanismo químico: a radiação UV induz fotoisomerização (conversão da forma enólica conjugada em dicetona) e fotodegradação parcial do filtro orgânico.',
        '3. Logo, mesmo sem contato com água, a reaplicação a cada 2 horas repõe moléculas fotoativas para manter a absorbância acima de 0,60 (alternativa A).'
      ],
      distractors: {
        A: 'CORRETA: articula corretamente a leitura quantitativa do gráfico (1,20 para 0,62 em 2 h) ao fenômeno químico de fotoisomerização/fotodegradação.',
        B: 'Incorreta: contradiz diretamente o gráfico, que mostra absorbância ainda elevada (0,96) após 1 hora.',
        C: 'Incorreta: filtros solares orgânicos não se transformam em ácido sulfúrico na pele sob radiação solar.',
        D: 'Incorreta: faz leitura inversa do gráfico — a absorbância diminui progressivamente de 1,20 até 0,30.',
        E: 'Incorreta: confunde excitação eletrônica molecular (fenômeno fotoquímico) com fusão nuclear (fenômeno de núcleos atômicos de altíssima energia).'
      }
    },
    {
      id: 'QUI-B-07',
      origin: 'Item Autoral (PACK Bônus SEDUC-MT)',
      tri: 'Difícil',
      skill: 'C7 – H24 / C5 – H18',
      topic: 'Compostos nitrogenados em fármacos (lidocaína), basicidade de aminas e solubilidade em meio aquoso',
      stem: 'A lidocaína é um anestésico local amplamente empregado em procedimentos odontológicos e cirúrgicos. Em sua forma neutra (base livre), sua solubilidade em água é muito baixa (0,4 g/L), dificultando o preparo de soluções injetáveis. Por isso, a indústria farmacêutica comercializa o fármaco na forma de cloridrato de lidocaína (obtido pela reação com HCl), elevando sua hidrossolubilidade para cerca de 680 g/L. Observe a estrutura da lidocaína abaixo.',
      svg: `
        <svg viewBox="0 0 460 185" role="img" aria-label="Fórmula estrutural da lidocaína destacando o nitrogênio da amida (N1) e o nitrogênio da amina terciária (N2) e dados de solubilidade" class="responsive-svg">
          <rect x="0" y="0" width="460" height="185" rx="10" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="230" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0B3D91">Lidocaína (Base Livre) — Sítios Nitrogenados N(1) e N(2)</text>
          <!-- Anel aromático com dois CH3 -->
          <polygon points="48,96 66,68 98,68 116,96 98,124 66,124" fill="none" stroke="#1F2937" stroke-width="2.2"/>
          <circle cx="82" cy="96" r="15" fill="none" stroke="#0B3D91" stroke-width="1.6"/>
          <line x1="98" y1="68" x2="112" y2="48" stroke="#1F2937" stroke-width="2"/>
          <text x="122" y="45" font-size="10.5" font-weight="700" fill="#374151">CH₃</text>
          <line x1="98" y1="124" x2="112" y2="144" stroke="#1F2937" stroke-width="2"/>
          <text x="122" y="151" font-size="10.5" font-weight="700" fill="#374151">CH₃</text>

          <!-- Amida N(1) -->
          <line x1="116" y1="96" x2="148" y2="96" stroke="#1F2937" stroke-width="2.2"/>
          <rect x="148" y="50" width="96" height="66" rx="8" fill="#EFF6FF" stroke="#1D4ED8" stroke-dasharray="4 2"/>
          <text x="168" y="100" text-anchor="middle" font-size="13" font-weight="700" fill="#1E3A8A">NH</text>
          <text x="168" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1E3A8A">N(1)</text>
          <line x1="184" y1="96" x2="210" y2="96" stroke="#1F2937" stroke-width="2.2"/>
          <text x="220" y="100" text-anchor="middle" font-size="13" font-weight="700" fill="#1F2937">C</text>
          <line x1="217" y1="86" x2="217" y2="68" stroke="#DC2626" stroke-width="2.2"/>
          <line x1="223" y1="86" x2="223" y2="68" stroke="#DC2626" stroke-width="2.2"/>
          <text x="220" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#DC2626">O</text>

          <!-- CH2 -->
          <line x1="230" y1="96" x2="262" y2="96" stroke="#1F2937" stroke-width="2.2"/>
          <text x="280" y="100" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1F2937">CH₂</text>

          <!-- Amina Terciária N(2) -->
          <line x1="298" y1="96" x2="328" y2="96" stroke="#1F2937" stroke-width="2.2"/>
          <rect x="326" y="48" width="118" height="92" rx="8" fill="#F5F3FF" stroke="#5B21B6" stroke-dasharray="4 2"/>
          <text x="346" y="100" text-anchor="middle" font-size="14" font-weight="700" fill="#5B21B6">N</text>
          <circle cx="343" cy="82" r="2.2" fill="#5B21B6"/><circle cx="349" cy="82" r="2.2" fill="#5B21B6"/>
          <text x="346" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5B21B6">N(2)</text>
          <line x1="358" y1="90" x2="384" y2="74" stroke="#1F2937" stroke-width="2"/>
          <text x="412" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#374151">CH₂CH₃</text>
          <line x1="358" y1="102" x2="384" y2="118" stroke="#1F2937" stroke-width="2"/>
          <text x="412" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#374151">CH₂CH₃</text>

          <!-- Rodapé explicativo -->
          <text x="230" y="172" text-anchor="middle" font-size="9.8" font-weight="700" fill="#065F46">Solubilidade em água: Base livre = 0,4 g/L  &rarr;  Sal (Cloridrato) = 680 g/L</text>
        </svg>
      `,
      command: 'Na obtenção do cloridrato de lidocaína com HCl, qual sítio nitrogenado sofre protonação preferencial e qual tipo de interação com a água explica o salto de solubilidade?',
      options: {
        A: 'O nitrogênio N(1), da função amina secundária, formando ligações metálicas com as moléculas de água.',
        B: 'O nitrogênio N(2), da função amina terciária, formando um sal orgânico catiônico que estabelece fortes interações íon-dipolo com a água.',
        C: 'O nitrogênio N(1), da função amida, pois a carbonila vizinha aumenta a disponibilidade do seu par de elétrons livres.',
        D: 'O nitrogênio N(2), da função nitrila, gerando uma molécula totalmente apolar com forças de London intensificadas.',
        E: 'Ambos os nitrogênios reagem perdendo prótons (H⁺) para o HCl, originando um ânion insolúvel.'
      },
      answer: 'B',
      steps: [
        '1. Classifique os dois grupos nitrogenados: N(1) está ligado diretamente a C=O, portanto pertence à função AMIDA; N(2) está ligado a três carbonos sem carbonila, caracterizando uma AMINA TERCIÁRIA.',
        '2. Avalie a basicidade: na amida N(1), o par de elétrons livres entra em ressonância com a carbonila (caráter praticamente neutro). Na amina terciária N(2), o par de elétrons está localizado e disponível para receber o H⁺ do HCl (base de Brønsted-Lowry).',
        '3. A protonação em N(2) gera o cátion amônio (R₃NH⁺ Cl⁻), um sal orgânico iônico que interage fortemente com a água polar por interações ÍON-DIPOLO, elevando a solubilidade em mais de 1 700 vezes (alternativa B).'
      ],
      distractors: {
        A: 'Incorreta: classifica erroneamente a amida N(1) como amina secundária e cita "ligações metálicas" inexistentes em solução aquosa molecular/iônica.',
        B: 'CORRETA: identifica a amina terciária N(2) como sítio básico preferencial e explica o aumento de hidrossolubilidade pelas interações íon-dipolo do sal formado.',
        C: 'Incorreta: inverte o efeito eletrônico — a carbonila da amida retira densidade eletrônica por ressonância, REDUZINDO (e não aumentando) a basicidade de N(1).',
        D: 'Incorreta: não há grupo nitrila (–C≡N) na lidocaína, e a formação de íons aumenta a polaridade, não a apolaridade.',
        E: 'Incorreta: o HCl é um ácido forte que DOA prótons (H⁺) à base orgânica; a amina recebe H⁺ formando cátion, não ânion.'
      }
    },
    {
      id: 'QUI-B-08',
      origin: 'Item Autoral (PACK Bônus SEDUC-MT)',
      tri: 'Difícil',
      skill: 'C7 – H25 / C2 – H6',
      topic: 'Biomateriais na agroindústria de Mato Grosso: poli(ácido lático) — PLA vs. polietileno (PE)',
      stem: 'Como alternativa sustentável aos plásticos derivados do petróleo, projetos de bioeconomia ligados à cadeia do milho de Mato Grosso exploram a produção de PLA — poli(ácido lático) — a partir da fermentação do amido de milho em ácido lático, seguida de polimerização. O gráfico abaixo compara a taxa de biodegradação em compostagem controlada e as unidades repetitivas do PLA e do polietileno (PE) convencional.',
      svg: `
        <svg viewBox="0 0 460 220" role="img" aria-label="Gráfico comparando biodegradação do bioplástico PLA (atingindo 92% em 6 meses) e do polietileno PE (menor que 2%) junto às suas unidades poliméricas" class="responsive-svg">
          <rect x="0" y="0" width="460" height="220" rx="10" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="230" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0B3D91">Biodegradação em Compostagem (58 °C, Umidade) — PLA vs. PE</text>
          <!-- Eixos -->
          <line x1="56" y1="170" x2="256" y2="170" stroke="#1F2937" stroke-width="2"/>
          <line x1="56" y1="38" x2="56" y2="170" stroke="#1F2937" stroke-width="2"/>
          <line x1="56" y1="48" x2="254" y2="48" stroke="#E5E7EB" stroke-dasharray="3 3"/>
          <line x1="56" y1="109" x2="254" y2="109" stroke="#E5E7EB" stroke-dasharray="3 3"/>
          <text x="48" y="52" text-anchor="end" font-size="9" fill="#374151">100%</text>
          <text x="48" y="113" text-anchor="end" font-size="9" fill="#374151">50%</text>
          <text x="48" y="173" text-anchor="end" font-size="9" fill="#374151">0%</text>
          <text x="56" y="185" text-anchor="middle" font-size="9" fill="#374151">0</text>
          <text x="122" y="185" text-anchor="middle" font-size="9" fill="#374151">2</text>
          <text x="188" y="185" text-anchor="middle" font-size="9" fill="#374151">4</text>
          <text x="254" y="185" text-anchor="middle" font-size="9" fill="#374151">6 meses</text>
          <text x="156" y="204" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1F2937">Tempo em compostagem industrial</text>

          <!-- Curva PLA -->
          <path d="M 56 170 Q 125 140 188 80 T 254 56" fill="none" stroke="#0E6B47" stroke-width="3"/>
          <circle cx="122" cy="138" r="3.5" fill="#0E6B47"/><circle cx="188" cy="80" r="3.5" fill="#0E6B47"/><circle cx="254" cy="56" r="3.5" fill="#0E6B47"/>
          <text x="206" y="50" font-size="9.5" font-weight="700" fill="#065F46">PLA (92%)</text>

          <!-- Curva PE -->
          <line x1="56" y1="168" x2="254" y2="166" stroke="#DC2626" stroke-width="3" stroke-dasharray="5 3"/>
          <text x="195" y="160" font-size="9.5" font-weight="700" fill="#991B1B">Polietileno (&lt;2%)</text>

          <!-- Estruturas Poliméricas -->
          <rect x="272" y="38" width="176" height="148" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
          <text x="360" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#0B3D91">Unidades Repetitivas</text>
          <rect x="282" y="64" width="156" height="52" rx="6" fill="#ECFDF5" stroke="#0E6B47"/>
          <text x="360" y="80" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065F46">PLA (Poli(ácido lático))</text>
          <text x="360" y="99" text-anchor="middle" font-size="9.5" font-family="monospace" fill="#1F2937">–[O–CH(CH₃)–C(=O)]ₙ–</text>
          <rect x="282" y="124" width="156" height="52" rx="6" fill="#FEF2F2" stroke="#DC2626"/>
          <text x="360" y="140" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991B1B">PE (Polietileno)</text>
          <text x="360" y="159" text-anchor="middle" font-size="9.5" font-family="monospace" fill="#1F2937">–[CH₂–CH₂]ₙ–</text>
        </svg>
      `,
      command: 'A acentuada diferença de biodegradabilidade mostrada no gráfico explica-se porque a cadeia principal do PLA, ao contrário da cadeia hidrocarbônica do polietileno, possui ligações características da função:',
      options: {
        A: 'Éter, que se rompem espontaneamente pela ausência de oxigênio no solo.',
        B: 'Éster, cuja polaridade torna a cadeia polimérica suscetível à hidrólise química e enzimática por microrganismos.',
        C: 'Amina, que sofre combustão espontânea a 58 °C liberando gás nitrogênio.',
        D: 'Hidrocarboneto aromático, facilmente dissolvido por água fria.',
        E: 'Cetona, impedindo o ataque de água e garantindo maior resistência que o polietileno.'
      },
      answer: 'B',
      steps: [
        '1. Observe a unidade repetitiva do PLA: –[O–CH(CH₃)–C(=O)]ₙ–. A conexão entre monômeros forma o grupo –C(=O)–O–, característico da função ÉSTER (um poliéster alifático).',
        '2. Compare com o polietileno (–[CH₂–CH₂]ₙ–), formado apenas por ligações apolares C–C e C–H, altamente inertes ao ataque aquoso e enzimático (biodegradação < 2%).',
        '3. No PLA, as ligações éster polares sofrem HIDRÓLISE na presença de umidade, calor (58 °C) e enzimas microbianas, regenerando ácido lático metabolizado a CO₂ e H₂O (92% em 6 meses — alternativa B).'
      ],
      distractors: {
        A: 'Incorreta: o grupo da cadeia do PLA tem carbonila vizinha ao oxigênio (éster, não éter), e a degradação depende da presença de água (hidrólise).',
        B: 'CORRETA: identifica corretamente o PLA como poliéster e explica sua biodegradabilidade pela susceptibilidade das ligações éster à hidrólise.',
        C: 'Incorreta: não há átomos de nitrogênio na estrutura do PLA nem combustão espontânea a 58 °C.',
        D: 'Incorreta: o PLA é um poliéster alifático (não possui anel aromático) e hidrocarbonetos aromáticos são apolares, não se dissolvendo facilmente em água fria.',
        E: 'Incorreta: além de errar a função orgânica (não é cetona), contradiz o gráfico que comprova maior degradação do PLA em relação ao PE.'
      }
    }
  ];

  /* =========================================================================
     2. TELEMETRIA xAPI (H5P.externalDispatcher + Fallback LGPD Seguro)
     ========================================================================= */
  const SESSION_ANON_ID = 'anon-mt-' + Math.random().toString(36).slice(2, 10);
  window.PACK_XAPI_LOG = window.PACK_XAPI_LOG || [];

  function emitXapiStatement(verbId, verbDisplay, objectId, objectName, resultObj) {
    const statement = {
      actor: {
        objectType: 'Agent',
        account: {
          homePage: 'https://seduc.mt.gov.br/pre-enem-digital',
          name: SESSION_ANON_ID
        }
      },
      verb: {
        id: 'http://adlnet.gov/expapi/verbs/' + verbId,
        display: { 'pt-BR': verbDisplay }
      },
      object: {
        id: 'https://seduc.mt.gov.br/pack-quimica-organica/' + objectId,
        definition: {
          name: { 'pt-BR': objectName }
        }
      },
      timestamp: new Date().toISOString()
    };

    if (resultObj) {
      statement.result = resultObj;
    }

    // Fallback garantido e auditável (LGPD: zero dados pessoais)
    window.PACK_XAPI_LOG.push(statement);

    // Integração nativa H5P / Plurall / LMS quando disponível
    try {
      if (window.H5P && window.H5P.externalDispatcher && typeof window.H5P.externalDispatcher.trigger === 'function') {
        window.H5P.externalDispatcher.trigger('xAPI', { data: { statement: statement } });
      }
    } catch (_err) {
      // Silencioso para não interromper a experiência do estudante
    }

    renderXapiViewer();
  }

  function renderXapiViewer() {
    const viewer = document.getElementById('xapi-log-viewer');
    if (!viewer) return;
    const recent = window.PACK_XAPI_LOG.slice(-8);
    viewer.textContent = JSON.stringify(recent, null, 2);
  }

  /* =========================================================================
     3. ESTADO GLOBAL & PROGRESSO DO ESTUDANTE
     ========================================================================= */
  const state = {
    visitedTabs: new Set(['partiu']),
    answers: {}, // { questionId: { selected: 'B', isCorrect: true } }
    currentSlide: 0,
    activeFilter: 'all'
  };

  function updateProgress() {
    const totalTabs = 4;
    const totalQuestions = QUESTIONS.length;
    const answeredCount = Object.keys(state.answers).length;
    const correctCount = Object.values(state.answers).filter((a) => a.isCorrect).length;

    // Peso: 40% navegação nas 4 etapas + 60% resolução das 8 questões
    const tabScore = (state.visitedTabs.size / totalTabs) * 40;
    const quizScore = (answeredCount / totalQuestions) * 60;
    const percent = Math.round(tabScore + quizScore);

    const fillEl = document.getElementById('progress-fill');
    const percentEl = document.getElementById('progress-percent');
    const barEl = document.getElementById('progress-bar');
    const detailEl = document.getElementById('progress-detail');

    if (fillEl) fillEl.style.width = percent + '%';
    if (percentEl) percentEl.textContent = percent + '%';
    if (barEl) barEl.setAttribute('aria-valuenow', String(percent));
    if (detailEl) {
      detailEl.textContent = `${state.visitedTabs.size} de ${totalTabs} etapas exploradas • ${answeredCount}/${totalQuestions} questões`;
    }

    // Atualizar estatísticas do painel do quiz
    const statAns = document.getElementById('stat-answered');
    const statCor = document.getElementById('stat-correct');
    const statAcc = document.getElementById('stat-accuracy');
    if (statAns) statAns.textContent = `${answeredCount} / ${totalQuestions}`;
    if (statCor) statCor.textContent = String(correctCount);
    if (statAcc) {
      const acc = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
      statAcc.textContent = acc + '%';
    }

    if (percent === 100) {
      emitXapiStatement('completed', 'concluiu', 'pack-completo', 'PACK Bônus Química Orgânica', {
        completion: true,
        score: { raw: correctCount, max: totalQuestions }
      });
    }
  }

  /* =========================================================================
     4. CONTROLE DE ABAS ACESSÍVEL (TECLADO + ARIA)
     ========================================================================= */
  const tabButtons = Array.from(document.querySelectorAll('[role="tab"]'));
  const tabPanels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

  function activateTab(tabKey, shouldFocus) {
    tabButtons.forEach((btn) => {
      const isMatch = btn.dataset.tab === tabKey;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
      btn.setAttribute('tabindex', isMatch ? '0' : '-1');
      if (isMatch && shouldFocus) btn.focus();
    });

    tabPanels.forEach((panel) => {
      const isMatch = panel.id === 'panel-' + tabKey;
      panel.classList.toggle('is-active', isMatch);
      panel.hidden = !isMatch;
    });

    state.visitedTabs.add(tabKey);
    updateProgress();
    emitXapiStatement('experienced', 'acessou etapa', 'tab/' + tabKey, 'Etapa ' + tabKey);

    const mainEl = document.getElementById('conteudo-principal');
    if (mainEl && !shouldFocus) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  tabButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => activateTab(btn.dataset.tab, false));
    btn.addEventListener('keydown', (e) => {
      let targetIdx = null;
      if (e.key === 'ArrowRight') targetIdx = (idx + 1) % tabButtons.length;
      if (e.key === 'ArrowLeft') targetIdx = (idx - 1 + tabButtons.length) % tabButtons.length;
      if (e.key === 'Home') targetIdx = 0;
      if (e.key === 'End') targetIdx = tabButtons.length - 1;
      if (targetIdx !== null) {
        e.preventDefault();
        activateTab(tabButtons[targetIdx].dataset.tab, true);
      }
    });
  });

  document.querySelectorAll('[data-goto]').forEach((btn) => {
    btn.addEventListener('click', () => activateTab(btn.dataset.goto, false));
  });

  /* =========================================================================
     5. ACORDEÃO INVESTIGATIVO (#partiu)
     ========================================================================= */
  const accordionTriggers = Array.from(document.querySelectorAll('.accordion-trigger'));

  accordionTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);
      const icon = trigger.querySelector('.acc-icon');

      trigger.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
      if (icon) icon.textContent = expanded ? '+' : '−';

      if (!expanded) {
        emitXapiStatement('interacted', 'expandiu problematização', 'accordion/' + panelId, trigger.textContent.trim());
      }
    });
  });

  /* =========================================================================
     6. CARROSSEL DE MICROLEARNING (Bora lá!)
     ========================================================================= */
  const slides = Array.from(document.querySelectorAll('.carousel-slide'));
  const dots = Array.from(document.querySelectorAll('.dot'));
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const counterEl = document.getElementById('carousel-counter');

  function showSlide(index) {
    const total = slides.length;
    state.currentSlide = (index + total) % total;

    slides.forEach((slide, i) => {
      const active = i === state.currentSlide;
      slide.classList.toggle('is-current', active);
      slide.hidden = !active;
    });

    dots.forEach((dot, i) => {
      const active = i === state.currentSlide;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-pressed', String(active));
    });

    if (counterEl) counterEl.textContent = `${state.currentSlide + 1} / ${total}`;
    emitXapiStatement('interacted', 'visualizou card', 'microlearning/card-' + (state.currentSlide + 1), 'Card ' + (state.currentSlide + 1));
  }

  if (prevBtn) prevBtn.addEventListener('click', () => showSlide(state.currentSlide - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showSlide(state.currentSlide + 1));
  dots.forEach((dot) => {
    dot.addEventListener('click', () => showSlide(Number(dot.dataset.slideTo)));
  });

  /* =========================================================================
     7. MOTOR DE QUIZ COM FEEDBACK IMEDIATO POR DISTRATOR (E aí, entendeu?)
     ========================================================================= */
  const quizContainer = document.getElementById('quiz-container');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const resetQuizBtn = document.getElementById('btn-reset-quiz');

  function getTriClass(tri) {
    if (tri === 'Fácil') return 'tri-facil';
    if (tri === 'Médio') return 'tri-medio';
    return 'tri-dificil';
  }

  function renderQuiz() {
    if (!quizContainer) return;
    quizContainer.innerHTML = '';

    const filtered = QUESTIONS.filter((q) => state.activeFilter === 'all' || q.tri === state.activeFilter);

    filtered.forEach((q, idx) => {
      const saved = state.answers[q.id];
      const article = document.createElement('article');
      article.className = 'question-card';
      article.id = 'card-' + q.id;

      const optionsHtml = Object.entries(q.options)
        .map(([letter, text]) => {
          let stateClass = '';
          let statusSr = '';
          if (saved) {
            if (letter === q.answer) {
              stateClass = 'is-correct';
              statusSr = ' (Alternativa correta)';
            } else if (letter === saved.selected) {
              stateClass = 'is-wrong';
              statusSr = ' (Sua escolha — incorreta)';
            }
          }
          return `
            <button type="button" class="option-btn ${stateClass}" data-qid="${q.id}" data-letter="${letter}" ${saved ? 'disabled' : ''} aria-label="Alternativa ${letter}: ${text}${statusSr}">
              <span class="option-letter" aria-hidden="true">${letter}</span>
              <span>${text}</span>
            </button>
          `;
        })
        .join('');

      let feedbackHtml = '';
      if (saved) {
        const isRight = saved.isCorrect;
        const chosenComment = q.distractors[saved.selected];
        const stepsHtml = q.steps.map((s) => `<li>${s}</li>`).join('');
        const distractorsHtml = Object.entries(q.distractors)
          .map(([ltr, comment]) => {
            const isKey = ltr === q.answer;
            return `<li class="${isKey ? 'is-key' : ''}"><strong>Alternativa ${ltr}:</strong> ${comment}</li>`;
          })
          .join('');

        feedbackHtml = `
          <div class="feedback-box ${isRight ? 'fb-correct' : 'fb-wrong'}" role="status" aria-live="polite">
            <p class="feedback-title">
              ${isRight ? '✅ Excelente! Você acertou o gabarito (' + q.answer + ').' : '❌ Quase lá! Você marcou ' + saved.selected + ', mas o gabarito oficial é ' + q.answer + '.'}
            </p>
            <p><strong>Análise imediata da sua escolha (${saved.selected}):</strong> ${chosenComment}</p>
            <details class="details-commentary" open>
              <summary>Ver Passo a Passo Didático e Análise Completa dos 4 Distratores</summary>
              <div class="commentary-body">
                <p><strong>Passo a passo de leitura e interpretação:</strong></p>
                <ol>${stepsHtml}</ol>
                <p><strong>Gabarito oficial (${q.answer}) e diagnóstico dos distratores:</strong></p>
                <ul class="distractor-list">${distractorsHtml}</ul>
              </div>
            </details>
          </div>
        `;
      }

      article.innerHTML = `
        <div class="question-meta">
          <span class="q-id">${q.id}</span>
          <span class="q-tri ${getTriClass(q.tri)}">TRI: ${q.tri}</span>
          <span class="q-skill">${q.skill}</span>
          <span class="q-origin">Questão ${idx + 1} • ${q.origin}</span>
        </div>
        <p class="question-stem">${q.stem}</p>
        ${q.svg ? `<div class="question-svg-box">${q.svg}</div>` : ''}
        <p class="question-command">${q.command}</p>
        <fieldset class="options-fieldset">
          <legend class="options-legend">Alternativas da questão ${q.id}</legend>
          ${optionsHtml}
        </fieldset>
        ${feedbackHtml}
      `;

      quizContainer.appendChild(article);
    });

    quizContainer.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', handleAnswerClick);
    });
  }

  function handleAnswerClick(e) {
    const btn = e.currentTarget;
    const qid = btn.dataset.qid;
    const selected = btn.dataset.letter;
    const question = QUESTIONS.find((item) => item.id === qid);
    if (!question || state.answers[qid]) return;

    const isCorrect = selected === question.answer;
    state.answers[qid] = { selected, isCorrect };

    renderQuiz();
    updateProgress();

    emitXapiStatement('answered', 'respondeu questão', 'question/' + qid, `${qid} (${question.skill})`, {
      success: isCorrect,
      response: selected,
      score: { raw: isCorrect ? 1 : 0, max: 1 }
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeFilter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderQuiz();
    });
  });

  if (resetQuizBtn) {
    resetQuizBtn.addEventListener('click', () => {
      state.answers = {};
      renderQuiz();
      updateProgress();
      emitXapiStatement('interacted', 'reiniciou simulado', 'quiz/reset', 'Reinício do Banco de Questões');
    });
  }

  /* =========================================================================
     8. EXPORTAÇÃO PDF (A4) & INICIALIZAÇÃO
     ========================================================================= */
  const printBtn = document.getElementById('btn-print');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      emitXapiStatement('interacted', 'exportou PDF', 'action/print-a4', 'Impressão / Exportação A4');
      window.print();
    });
  }

  const refreshXapiBtn = document.getElementById('btn-refresh-xapi');
  if (refreshXapiBtn) {
    refreshXapiBtn.addEventListener('click', renderXapiViewer);
  }

  // Inicialização limpa
  renderQuiz();
  updateProgress();
  emitXapiStatement('experienced', 'iniciou', 'pack-home', 'PACK Bônus Química Orgânica — Pré-Enem Digit@l MT');
})();