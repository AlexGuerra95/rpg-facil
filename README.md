# RPG Fácil

Mesa virtual para jogar **Ordem Paranormal RPG** online, direto do navegador, no computador ou no celular. O mestre cria uma sala, os jogadores entram com um código e tudo é sincronizado em tempo real: fichas, mapa, combate, chat e pistas.

**Acesse:** https://rpg-facil.vercel.app

## Funcionalidades

### Para os jogadores

- **Ficha automatizada:** PV, PE, SAN e Defesa são calculados a partir de classe, origem, NEX e atributos.
- **Inventário:** controle de peso, categoria e patente, com modificações de itens.
- **Combate:** o botão de atacar rola acerto, dano e crítico.
- **Rolagem de dados e chat:** mensagens públicas ou sussurros privados.
- **Ficha em PDF:** exportação para usar fora do app.

### Para o mestre

- **Mapa tático:** troca de mapa, grid, escala e tokens que os jogadores movem.
- **Bestiário:** criaturas prontas para invocar na mesa, com status ocultos para os jogadores.
- **Handouts:** envio de imagens e pistas para todos.
- **Sala trancada:** impede a entrada de novas pessoas durante a sessão.
- **Modo streamer:** janela separada para usar como fonte no OBS.

### Conteúdo do sistema

3 classes com trilhas, 26 origens, 28 perícias, 82 rituais, 32 criaturas e 85 itens.

## Tecnologias

- **Interface:** React 19, React Router, Tailwind CSS e shadcn/ui (Radix UI)
- **Dados em tempo real e login:** Firebase (Firestore, Storage e Authentication com Google ou anônimo)
- **PDF:** jsPDF e html2canvas
- **Hospedagem:** Vercel

## Como rodar

Você precisa de Node.js, Yarn e um projeto no [Firebase](https://console.firebase.google.com/) com Firestore, Storage e Authentication ativados (métodos Google e Anônimo).

1. Clone o repositório e instale as dependências:

   ```bash
   git clone https://github.com/AlexGuerra95/rpg-facil.git
   cd rpg-facil/frontend
   yarn install
   ```

2. Crie o arquivo `frontend/.env.local` com as chaves do seu projeto no Firebase:

   ```env
   REACT_APP_FIREBASE_API_KEY=
   REACT_APP_FIREBASE_AUTH_DOMAIN=
   REACT_APP_FIREBASE_PROJECT_ID=
   REACT_APP_FIREBASE_STORAGE_BUCKET=
   REACT_APP_FIREBASE_MESSAGING_SENDER_ID=
   REACT_APP_FIREBASE_APP_ID=
   ```

3. Inicie o app:

   ```bash
   yarn start
   ```

O app abre em http://localhost:3000.

## Estrutura

```text
frontend/src/
├── components/   Ficha, inventário, mapa, chat, bestiário e handouts
├── contexts/     Login e estado da sala
├── data/         Classes, origens, perícias, rituais, itens e criaturas
├── pages/        Lobby, criação de ficha, lista de fichas e sala de jogo
├── services/     Configuração do Firebase
└── utils/        Cálculos de regras e tratamento de imagens
```

## Aviso

Projeto de fã, sem fins lucrativos e sem vínculo oficial. Ordem Paranormal RPG pertence aos seus criadores e à Jambô Editora.
