# Ordem Paranormal Virtual Tabletop v1.3

Sistema de mesa virtual em tempo real para o RPG **Ordem Paranormal v1.3**, desenvolvido com React, Firebase e regras completas do sistema.

---

## 🎯 Funcionalidades Implementadas

### ✅ Sistema de Autenticação
- **Login Anônimo Firebase**: Usuários entram com um apelido (nickname)
- **Persistência Local**: O app salva o `uid` e `nickname` no `localStorage` para restaurar sessões

### ✅ Gerenciamento de Mesas
- **Criar Mesa (Mestre)**: Gera código de 6 dígitos automaticamente
- **Entrar na Mesa (Jogador)**: Acesso via código compartilhado
- **Sincronização em Tempo Real**: Firebase Firestore mantém estado atualizado
- **Desconexão do Host**: Se o Mestre sair, todos são desconectados

### ✅ Ficha de Personagem Automatizada
- **Criação Completa**: Nome, Classe, Origem, NEX, Atributos, Perícias
- **Cálculos Automáticos**:
  - **PV/PE/SAN**: Calculados automaticamente pela classe e NEX%
  - **Defesa**: 10 + AGI
  - **Perícias**: Modificador = (Atributo × 5) + 5 (se treinada)
  - **Capacidade de Inventário**: 5 × FOR (mínimo 2 se FOR = 0)
- **Sincronização em Tempo Real**: Mudanças são instantâneas para o Mestre

### ✅ Interface de Jogo (Game Room)

#### 👁️ Visão do Mestre:
- Visualiza a **Mesa** com avatares dos jogadores
- Vê **Fichas Minimizadas** de todos (PV, PE, SAN, Defesa)
- Pode **expandir qualquer ficha** para visualização completa
- **Acessa todas as mensagens do chat** (inclusive privadas)

#### 🎭 Visão do Jogador:
- Visualiza a **Mesa** com os participantes
- Gerencia sua **ficha completa** com edição de PV/PE/SAN em tempo real
- Envia mensagens **públicas ou privadas** para outros jogadores ou Mestre

### ✅ Chat Integrado
- **Mensagens Públicas**: Visíveis para todos
- **Mensagens Privadas**: Entre jogador-jogador ou jogador-Mestre
- **Visibilidade do Mestre**: Vê TODAS as mensagens (até privadas)

### ✅ Regras v1.3 Implementadas

#### Classes:
- **Combatente**: PV alto, especialista em combate
- **Especialista**: Versátil, 8 perícias treinadas
- **Ocultista**: PE alto, domínio de rituais

#### Origens (22 disponíveis):
- Acadêmico, Agente de Saúde, Amnésico, Artista, Atleta, Criminoso, Desgarrado, Engenheiro, Executivo, Investigador, Lutador, Mercenário, Militar, Operário, Policial, Religioso, Servidor Público, Teórico da Conspiração, Trabalhador Rural, Trambiqueiro, Universitário, Vítima

#### Perícias (27 perícias):
- Todas com atributo base correto e flag "Apenas Treinada"
- Sistema de modificadores automático

#### Itens (35+ itens base):
- Armas Simples, Táticas e Pesadas
- Equipamentos de Proteção (Coletes, Armaduras)
- Equipamentos Gerais (Kit Médico, Rádio, Laptop, etc)
- Itens Paranormais
- Consumíveis (Granadas, Munição)
- Sistema de Categorias (0, I, II, III, IV) e restrição por Patente

---

## 🔧 Configuração do Firebase

### 1. Criar Projeto no Firebase Console
Acesse: https://console.firebase.google.com/

1. Clique em **"Criar um projeto"**
2. Dê um nome (ex: `ordem-paranormal-vtt`)
3. Desabilite Google Analytics (opcional)
4. Aguarde a criação

### 2. Ativar Serviços

#### a) **Authentication**
1. No menu lateral: **Build → Authentication**
2. Clique em **"Começar"**
3. Na aba **"Sign-in method"**, ative: **Anônimo (Anonymous)**

#### b) **Firestore Database**
1. No menu lateral: **Build → Firestore Database**
2. Clique em **"Criar banco de dados"**
3. Escolha modo: **Produção**
4. Escolha localização (ex: `southamerica-east1`)
5. Em **Regras**, configure:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Rooms
    match /rooms/{roomId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null;
      allow delete: if request.auth != null && 
                      resource.data.hostUid == request.auth.uid;
      
      // Messages subcollection
      match /messages/{messageId} {
        allow read: if request.auth != null;
        allow create: if request.auth != null;
      }
    }
    
    // Characters
    match /characters/{characterId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
  }
}
```

### 3. Obter Credenciais
1. No menu lateral: **⚙️ Configurações do Projeto**
2. Role até **"Seus aplicativos"**
3. Clique no ícone **</> Web**
4. Dê um nome (ex: `ordem-paranormal-web`)
5. **NÃO** marque "Firebase Hosting"
6. Copie as credenciais mostradas

### 4. Configurar .env
Edite `/app/frontend/.env` e substitua:

```env
REACT_APP_FIREBASE_API_KEY=AIza...
REACT_APP_FIREBASE_AUTH_DOMAIN=seu-projeto.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=seu-projeto
REACT_APP_FIREBASE_STORAGE_BUCKET=seu-projeto.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789
REACT_APP_FIREBASE_APP_ID=1:123456:web:abc123
```

### 5. Reiniciar Frontend
```bash
sudo supervisorctl restart frontend
```

---

## 🎮 Como Usar

### Fluxo Básico

#### 1️⃣ **Primeiro Acesso**
- App pede seu **apelido/nickname**
- Firebase faz login anônimo automaticamente
- Nickname fica salvo no navegador

#### 2️⃣ **Criar Ficha**
- No lobby, clique em **"Criar Ficha"**
- Preencha: Nome, Classe, Origem, NEX
- Distribua **9 pontos** entre atributos (0-5 cada)
- Marque **perícias treinadas** (clique nos cards)
- Salve a ficha

#### 3️⃣ **Criar Mesa (Mestre)**
- No lobby, clique em **"Criar Mesa"**
- Selecione uma ficha para o Mestre
- App gera código de **6 dígitos**
- Compartilhe o código com os jogadores

#### 4️⃣ **Entrar na Mesa (Jogador)**
- No lobby, clique em **"Entrar na Mesa"**
- Digite o código fornecido pelo Mestre
- Selecione sua ficha de personagem
- Você entra na sala!

#### 5️⃣ **Na Mesa de Jogo**

**Mestre:**
- Vê fichas resumidas de todos os jogadores
- Clica em uma ficha para expandir (visão completa)
- Monitora PV/PE/SAN em tempo real
- Acessa todo o chat (inclusive mensagens privadas)

**Jogador:**
- Gerencia sua ficha (edita PV, PE, SAN)
- Envia mensagens públicas ou privadas
- Vê a mesa com todos os participantes

---

## 📊 Estrutura de Dados (Firestore)

### Collection: `rooms/`
```javascript
{
  hostUid: "firebase_uid_do_mestre",
  hostNickname: "NomeMestre",
  roomCode: "123456",
  players: [
    {
      uid: "firebase_uid",
      nickname: "NomeJogador",
      characterId: "id_da_ficha"
    }
  ],
  createdAt: Timestamp
}
```

### Subcollection: `rooms/{roomId}/messages/`
```javascript
{
  from: "firebase_uid_remetente",
  fromName: "NomeRemetente",
  to: "all" | "firebase_uid_destinatario",
  content: "Texto da mensagem",
  isPrivate: true | false,
  timestamp: Timestamp
}
```

### Collection: `characters/`
```javascript
{
  id: "character_id",
  ownerUid: "firebase_uid",
  name: "Nome do Personagem",
  classId: "combatente" | "especialista" | "ocultista",
  originId: "investigador" | "policial" | etc,
  nex: 5,
  attributes: {
    agi: 2,
    for: 3,
    int: 1,
    pre: 2,
    vig: 1
  },
  trainedSkills: ["investigacao", "pontaria", ...],
  inventory: [],
  profilePicture: "url_opcional",
  currentPV: 25,
  currentPE: 12,
  currentSAN: 16,
  derivedStats: {
    pv: 25,
    pe: 12,
    san: 16,
    defense: 12
  },
  updatedAt: Timestamp
}
```

---

## 🧮 Fórmulas de Cálculo

### PV (Pontos de Vida)
- **Combatente**: `20 + VIG + (NEX/5) × (4 + VIG)`
- **Especialista**: `16 + VIG + (NEX/5) × (3 + VIG)`
- **Ocultista**: `12 + VIG + (NEX/5) × (2 + VIG)`

### PE (Pontos de Esforço)
- **Combatente**: `2 + PRE + (NEX/5) × (2 + PRE)`
- **Especialista**: `3 + PRE + (NEX/5) × (3 + PRE)`
- **Ocultista**: `4 + PRE + (NEX/5) × (4 + PRE)`

### SAN (Sanidade)
- **Combatente**: `12 + (NEX/5) × 3`
- **Especialista**: `16 + (NEX/5) × 4`
- **Ocultista**: `20 + (NEX/5) × 5`

### Defesa
```
Defesa = 10 + AGI
```

### Perícias
```
Modificador = (Atributo × 5) + Bônus

Bônus = +5 (se treinada)
       | 0 (se não treinada e perícia permite uso destreinado)
       | null (se "apenas treinada" e não possui treinamento)
```

### Capacidade de Inventário
```
Capacidade = 5 × FOR
Se FOR = 0: Capacidade = 2
```

---

## 🚀 Tecnologias

- **Frontend**: React 19, React Router, Tailwind CSS
- **UI Components**: Radix UI (Shadcn/ui)
- **Backend Real-time**: Firebase (Auth, Firestore)
- **Ícones**: Lucide React
- **Notificações**: Sonner (Toast)
- **Fonts**: EB Garamond (títulos), Inter (corpo)

---

## 🎨 Design System

### Cores Principais
- **Background**: `#0a0a0a` (preto profundo)
- **Cards**: `#1a1a1a` (cinza escuro)
- **Borders**: `#2a2a2a` (cinza médio)
- **Accent Primary**: `#b91c1c` (vermelho sangue)
- **Accent Secondary**: `#facc15` (âmbar/alerta)
- **Text**: `#ffffff` (branco), `#9ca3af` (cinza claro)

### Tipografia
- **Headings**: EB Garamond (serif, investigativo)
- **Body**: Inter (sans-serif, legibilidade)

---

## 📝 To-Do / Melhorias Futuras

### Prioridade Alta
- [ ] Upload de foto de perfil (Avatar)
- [ ] Sistema completo de inventário (drag-and-drop)
- [ ] Dados rolados no chat (ex: `/roll 1d20+5`)
- [ ] Histórico de dano/cura (log de PV)

### Prioridade Média
- [ ] Rituais implementados (lista e efeitos)
- [ ] Habilidades de classe expandidas
- [ ] Sistema de combate visual (iniciativa)
- [ ] Mapa/Grid integrado (Canvas ou Three.js)

### Prioridade Baixa
- [ ] Temas alternativos (claro, roxo)
- [ ] Sons ambiente (música investigativa)
- [ ] Exportar ficha em PDF
- [ ] Sistema de conquistas/badges

---

## 🐛 Troubleshooting

### Problema: "Firebase não inicializa"
**Solução**: Verifique se todas as variáveis em `/app/frontend/.env` estão preenchidas corretamente.

### Problema: "Erro de permissão no Firestore"
**Solução**: Confirme que as regras do Firestore permitem leitura/escrita para usuários autenticados.

### Problema: "Chat não sincroniza"
**Solução**: Verifique se a subcoleção `messages` está criada corretamente dentro de `rooms/{roomId}`.

### Problema: "Fichas não aparecem"
**Solução**: Certifique-se de estar autenticado (apelido inserido) e que a collection `characters` existe.

---

## 📜 Licença & Créditos

**Sistema de RPG**: Ordem Paranormal é de propriedade de Cellbit e Jambô Editora.

**Código**: Este projeto é uma ferramenta de suporte para jogadores, sem fins lucrativos.

**Desenvolvido por**: Sistema automatizado Emergent AI (E1)

---

## 🎲 Divirta-se investigando o paranormal!

Para suporte ou dúvidas, consulte a documentação do Firebase ou abra uma issue no repositório.
