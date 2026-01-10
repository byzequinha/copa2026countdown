# ⚽ Copa do Mundo 2026 - Countdown

Aplicação de contagem regressiva elegante e interativa para a Copa do Mundo FIFA 2026, hospedada nos Estados Unidos, México e Canadá.

![React](https://img.shields.io/badge/React-18.3-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue) ![Docker](https://img.shields.io/badge/Docker-Ready-green)

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Como Usar](#como-usar)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Simulador de Datas (DEV)](#simulador-de-datas-dev)
- [Gerenciamento de Times](#gerenciamento-de-times)
- [Deploy](#deploy)
- [Autor](#autor)

## 🎯 Sobre o Projeto

Esta aplicação apresenta uma experiência visual imersiva que acompanha todas as fases da Copa do Mundo 2026:

- **Antes da Copa**: Contador regressivo até o início do evento
- **Durante a Copa**: Mostra a fase atual, times participantes e tempo restante
- **Após a Copa**: Mensagem de encerramento

### Destaques

- 🎨 Design temático com cores da Copa do Mundo
- 📱 Totalmente responsivo (mobile, tablet, desktop)
- ⚡ Animações suaves e elegantes
- 🔄 Atualização em tempo real
- 🏆 Exibição dinâmica dos times nas fases finais
- 🧪 Simulador de datas para testes em desenvolvimento

## ✨ Funcionalidades

### 1. Contador Regressivo Inteligente

- **Antes da Copa**: Mostra dias, horas, minutos e segundos até o início
- **Durante as Fases**: Contador até o final da fase atual
- **Fases Suportadas**:
  - Fase de Grupos (11-26 jun)
  - Oitavas de Final (27 jun - 3 jul)
  - Quartas de Final (4-5 jul)
  - Semifinais (8-9 jul)
  - Disputa de 3º Lugar (12 jul)
  - Final (13 jul)

### 2. Exibição de Times

#### Semifinais
Mostra os dois jogos das semifinais lado a lado (desktop) ou empilhados (mobile):
```
Times nas Semifinais
Jogo 1: Brasil vs Argentina
Jogo 2: França vs Alemanha
```

#### Final
Exibe os finalistas automaticamente com base nos vencedores das semifinais:
```
Grande Final
Brasil vs França
```

#### Disputa de 3º Lugar
Calcula automaticamente os perdedores das semifinais:
```
Disputa de 3º Lugar
Argentina vs Alemanha
```

### 3. Indicador de Próxima Fase

Durante a Copa, mostra qual será a próxima fase após a atual.

### 4. Elementos Visuais

- 🏆 Troféu animado flutuante
- ⚽ Bolas de futebol decorativas com rotação
- 🚩 Bandeiras de 16 seleções com animação de fade-in/out
- 🎨 Gradientes dourados e verdes temáticos

## 🛠️ Tecnologias

- **React 18.3** - Framework frontend
- **TypeScript 5.5** - Tipagem estática
- **Vite** - Build tool
- **Docker** - Containerização
- **Nginx** - Servidor web (produção)

## 🚀 Como Usar

### Desenvolvimento

#### Opção 1: Com Docker (Recomendado)
```bash
docker compose -f docker-compose.dev.yml up
```
Acesse: http://localhost:5173

#### Opção 2: Local
```bash
npm install
npm run dev
```

### Produção

#### Build
```bash
npm run build
```

#### Docker
```bash
docker compose up -d
```
Acesse: http://localhost

## 📁 Estrutura do Projeto

```
Copa_2026/
├── src/
│   ├── components/
│   │   ├── CountdownTimer.tsx    # Componente principal do contador
│   │   ├── DateSimulator.tsx     # Simulador de datas (DEV)
│   │   ├── Flag.tsx               # Componente de bandeiras
│   │   ├── Footer.tsx             # Rodapé
│   │   ├── SoccerBall.tsx         # Bola de futebol animada
│   │   └── Trophy.tsx             # Troféu
│   ├── data/
│   │   └── worldCupMatches.json   # Dados dos jogos
│   ├── types/
│   │   └── countdown.ts           # Tipos TypeScript
│   ├── utils/
│   │   ├── countdown.ts           # Lógica do contador
│   │   ├── matchesData.ts         # Funções para dados dos times
│   │   └── worldCupPhases.ts      # Gerenciamento de fases
│   ├── App.tsx                    # Componente raiz
│   ├── main.tsx                   # Entry point
│   └── index.css                  # Estilos globais
├── docker-compose.yml             # Docker produção
├── docker-compose.dev.yml         # Docker desenvolvimento
├── Dockerfile                     # Build de produção
├── Dockerfile.dev                 # Build de desenvolvimento
└── README.md
```

## 🧪 Simulador de Datas (DEV)

#### Use:

```bash
docker compose -f docker-compose.dev.yml up
```

### Visão Geral

Em modo de desenvolvimento, um botão flutuante "🕐 Debug" aparece no canto inferior direito, permitindo simular diferentes datas para testar todas as funcionalidades.

### Como Usar

1. **Abrir o Painel**: Clique no botão "🕐 Debug"

2. **Escolher Data Pré-definida**: Selecione uma das 9 opções:
   - Antes da Copa (Hoje)
   - Início - Fase de Grupos
   - Meio - Fase de Grupos
   - Oitavas de Final
   - Quartas de Final
   - Semifinais
   - Disputa de 3º Lugar
   - Final
   - Após a Copa

3. **Data Customizada**: Use o campo datetime-local para datas específicas

4. **Resetar**: Clique em "Resetar para Hoje" para voltar à data real

### Disponibilidade

- ✅ Visível em `NODE_ENV === 'development'`
- ❌ Não aparece em produção

## ⚙️ Gerenciamento de Times

### Arquivo de Configuração

Os times são gerenciados no arquivo `src/data/worldCupMatches.json`:

```json
{
  "semifinals": {
    "match1": {
      "team1": "BRA",
      "team2": "ARG",
      "date": "2026-07-08",
      "winner": "BRA"
    },
    "match2": {
      "team1": "FRA",
      "team2": "GER",
      "date": "2026-07-09",
      "winner": "FRA"
    }
  },
  "thirdPlace": {
    "team1": null,
    "team2": null,
    "date": "2026-07-12",
    "winner": null
  },
  "final": {
    "team1": null,
    "team2": null,
    "date": "2026-07-13",
    "winner": null
  }
}
```

### Como Atualizar

#### 1. Durante as Semifinais

Edite os times que jogarão:
```json
"semifinals": {
  "match1": {
    "team1": "BRA",
    "team2": "ARG"
  },
  "match2": {
    "team1": "FRA",
    "team2": "GER"
  }
}
```

#### 2. Após as Semifinais

Defina os vencedores:
```json
"semifinals": {
  "match1": {
    "team1": "BRA",
    "team2": "ARG",
    "winner": "BRA"  // Brasil venceu
  },
  "match2": {
    "team1": "FRA",
    "team2": "GER",
    "winner": "FRA"  // França venceu
  }
}
```

**Resultado Automático**:
- Final: Brasil vs França
- 3º Lugar: Argentina vs Alemanha

### Códigos de Times Suportados

Os códigos seguem o padrão ISO de 3 letras:

```
BRA - Brasil          FRA - França
ARG - Argentina       GER - Alemanha
ESP - Espanha         ENG - Inglaterra
NED - Holanda         POR - Portugal
ITA - Itália          URU - Uruguai
BEL - Bélgica         MEX - México
USA - Estados Unidos  CAN - Canadá
JPN - Japão           KOR - Coreia do Sul
CHI - Chile           COL - Colômbia
CRO - Croácia         SUI - Suíça
```

Para adicionar novos times, edite o objeto `teamNames` no JSON.

## 🌐 Deploy

### Docker Compose (Produção)

```bash
# Build e iniciar
docker compose up -d

# Verificar logs
docker compose logs -f

# Parar
docker compose down
```

### Variáveis de Ambiente

Não há variáveis de ambiente configuráveis. Tudo é gerenciado via JSON.

## 🎨 Personalização

### Cores

As cores principais estão definidas em `src/index.css`:

```css
:root {
  --gold: #ffd700;           /* Dourado principal */
  --gold-dark: #cc9c00;       /* Dourado escuro */
  --green-primary: #1a5f3f;   /* Verde principal */
  --green-dark: #0d3d28;      /* Verde escuro */
  --green-darker: #051912;    /* Verde mais escuro */
}
```

### Responsividade

Breakpoints:

- Mobile: < 768px
- Tablet: 768px - 1023px
- Desktop: 1024px - 1439px
- Desktop Large: 1440px - 1919px
- Full HD: 1920px+

## 📝 Notas Técnicas

### Cálculos Automáticos

1. **Finalistas**: Calculados automaticamente dos vencedores das semifinais
2. **3º Lugar**: Calculados dos perdedores das semifinais
3. **Tempo Restante**: Atualizado a cada segundo
4. **Fase Atual**: Detectada automaticamente pela data/hora

### Performance

- Intervalo de atualização: 1000ms (1 segundo)
- Animações CSS otimizadas
- Lazy loading de componentes
- Memoização de cálculos pesados

## 👨‍💻 Autor

**Zequinha**
- LinkedIn: [Zequinha](https://www.linkedin.com/in/zequinha/)

## 📄 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

---

**Versão:** 1.1
**Data de Criação:** Janeiro 2025
**Última Atualização:** Janeiro 2025

© Zequinha — Copa do Mundo 2026 Countdown
