# Relatório de Transparência no Uso de Inteligência Artificial e Curadoria Humana (*Human-in-the-Loop*)

**Recurso:** PACK Bônus Interativo — *Química Orgânica: Funções, Propriedades e Aplicações*  
**Contexto Institucional:** Projeto Pré-Enem Digit@l MT (SEDUC-MT) — Entregas Pós-ENEM 2026 / Preparação ENEM 2027  
**Data de Elaboração:** Novembro de 2026

---

## 1. Propósito do Relatório

Este documento registra de forma transparente como ferramentas de Inteligência Artificial Generativa foram empregadas como **coautoras assistivas** na produção deste Recurso Educacional Aberto (REA), sob supervisão, validação técnica e curadoria pedagógica humana contínua (*Human-in-the-Loop*).

---

## 2. Divisão de Responsabilidades (IA × Curadoria Docente)

| Etapa do Desenvolvimento | Apoio Assistivo da IA | Curadoria e Validação Humana (*Human-in-the-Loop*) |
| :--- | :--- | :--- |
| **Alinhamento Curricular (SEDUC-MT / INEP)** | Estruturação inicial do roteiro no padrão PACK (`#partiu`, `Bora lá!`, `E aí, entendeu?`, `Encarte Docente`) e mapeamento de habilidades. | Conferência integral com o *Orientativo Pós-ENEM 2026 (SEDUC-MT)*, com a *Matriz de Referência de Ciências da Natureza (INEP)* e integração fiel dos itens do Banco da 5ª Semana (`QUI-S5-01`, `QUI-S5-03` e `QUI-S5-06`). |
| **Rigor Científico em Química Orgânica** | Redação de explicações dialógicas, exemplos cotidianos (ácido lático, tensoativos, perfumaria, protetor solar) e esquemas reacionais. | Revisão estequiométrica e estrutural de todas as moléculas (paracetamol, ácido lático, limoneno, vanilina, triglicerídeos, lidocaína e PLA), garantindo precisão nas classificações funcionais, polaridade, forças intermoleculares e basicidade de aminas/amidas. |
| **Elaboração e Calibração TRI dos 8 Itens** | Geração de situações-problema inéditas, gráficos de dados científicos e redação de justificativas detalhadas para cada distrator. | Auditoria pedagógica de coerência interna: verificação de gabarito único inequívoco, eliminação de ambiguidades nos comandos e equilíbrio progressivo de dificuldade (3 Fáceis, 3 Médios e 2 Difíceis). |
| **Desenvolvimento Front-end & SVG Inline** | Escrita do código HTML5 semântico, CSS3 responsivo/`@media print`, motor ES6+ e diagramas vetoriais SVG inline. | Testes funcionais em navegadores desktop/mobile, checagem de contraste WCAG 2.1 AA, validação de navegação via teclado, inspeção da exportação em PDF A4 e auditoria do log xAPI. |

---

## 3. Verificações Críticas Realizadas

1. **Prevenção de Erros Conceituais Clássicos:** Confirmou-se rigorosamente a distinção entre *fenol* e *álcool* no paracetamol (`QUI-S5-01`), entre *amida* e *amina* na lidocaína (`QUI-B-07`), entre *transesterificação* e *saponificação* no biodiesel (`QUI-S5-06`) e entre *hidrólise de poliésteres* e degradação de poliolefinas no PLA (`QUI-B-08`).
2. **Contextualização Regional Autêntica:** Os exemplos regionais foram ancorados em cadeias reais de Mato Grosso (biodiesel de soja, etanol de milho e rotas de bioeconomia/biomateriais), evitando generalizações caricatas.
3. **Privacidade e Proteção de Dados (LGPD — Lei nº 13.709/2018):** Nenhum dado pessoal de estudantes ou docentes foi inserido em prompts ou armazenado na aplicação. A telemetria xAPI gera apenas um token efêmero de sessão anônimo em memória.
4. **Propriedade Intelectual e Licenciamento Aberto:** Todos os gráficos vetoriais (SVG) foram produzidos originalmente em código aberto, eliminando riscos de direitos autorais de imagens de terceiros e permitindo licenciamento transparente sob **MIT** (código) e **CC BY-SA 4.0** (conteúdo).

---

## 4. Declaração de Responsabilidade Pedagógica

A responsabilidade final pela pertinência didática, exatidão científica e adequação sociocultural deste material aos estudantes da rede pública estadual de Mato Grosso pertence integralmente à curadoria docente do **Projeto Pré-Enem Digit@l MT**.