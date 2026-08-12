# 📘 Documentação de Redesenho e Arquitetura: RASP Automação

> **Projeto:** Redesenho e Modernização do Portal Institucional  
> **Cliente:** RASP Automação (https://raspautomacao.com.br/)  
> **Data:** Agosto / 2026  
> **Responsável:** Engenharia & Design UI/UX  
> **Stack:** HTML5 Semântico, CSS3 Moderno (Vanilla), JavaScript Modular ES6+ (Sem frameworks pesados/React).

---

## 1. 🎯 Diretrizes Técnicas & Estrutura Final

### 1.1 Hero Section Balanceado & Alinhamento Perfeito
- **Grid de 2 Colunas Equilibrado (1fr 1fr):**
  - **Coluna Esquerda:** Tag de engenharia, título com gradiente industrial, parágrafo institucional, botões de ação e trust badges inline (sem quebras ou deslocamentos).
  - **Coluna Direita (Showcase Card):** Cartão emoldurado com cabeçalho de status técnico (`● RASP AUTOMAÇÃO // PORTFÓLIO TÉCNICO`), slider com as imagens originais centralizadas em sua resolução nativa com legendas e controles integrados no rodapé do próprio cartão.
  - **Eliminação de Deslocamentos:** Remoção de elementos com margens negativas absolutas (`floating-heritage`) que causavam desalinhamento visual e overflow.

### 1.2 Estrutura Limpa (Sem Seção de Retrofit)
- Conforme solicitado, a seção de Retrofit foi totalmente removida, concentrando a experiência do usuário nos 6 serviços essenciais, história da empresa, parceiros e canal direto de orçamento/WhatsApp.

---

## 2. 📸 Imagens Originais Utilizadas

- `assets/images/original/logotipo.png`: Logotipo oficial da RASP.
- `assets/images/original/imagem-empresa.png`: Símbolo tradicional da empresa com lâmpada e robótica.
- `assets/images/original/img1.jpg`: Instalações Elétricas Industriais e Residenciais.
- `assets/images/original/img2.jpg`: Controle e Automação de Processos.
- `assets/images/original/img3.jpg`: Montagem de Painéis Elétricos.
- `assets/images/original/img4.jpg`: Projetos Elétricos.
- `assets/images/original/img5.jpg`: Manutenção em Geral.
- `assets/images/original/img6.jpg`: Programação de CLPs e IHMs.

---

## 3. 🎨 Identidade Visual & Tipografia

- **Fontes:** `Plus Jakarta Sans` (Títulos e Logotipo), `Inter / Roboto` (Textos e Formulários), `Roboto Mono` (Tags de normas, contadores e telemetria).
- **Cores:** Vermelho Industrial `#C8102E`, Vermelho Escuro `#9E0B22`, Laranja `#EA580C`, Ardósia Escuro `#0F172A` e Branco `#FFFFFF`.

---

## 4. 📂 Estrutura de Arquivos

- [`index.html`](file:///d:/ATG_2608/remake_raspAutomacoes/index.html)
- [`css/style.css`](file:///d:/ATG_2608/remake_raspAutomacoes/css/style.css)
- [`js/main.js`](file:///d:/ATG_2608/remake_raspAutomacoes/js/main.js)
- [`assets/images/original/`](file:///d:/ATG_2608/remake_raspAutomacoes/assets/images/original/)
