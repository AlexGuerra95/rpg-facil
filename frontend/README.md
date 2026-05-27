# RPG Fácil - Virtual Tabletop (Ordem Paranormal) 🎲

Bem-vindo ao **RPG Fácil**, um Virtual Tabletop (VTT) moderno, rápido e construído especificamente para o sistema de RPG **Ordem Paranormal (v1.3)**.

Este projeto foi desenvolvido para permitir que Mestres e Jogadores tenham uma experiência imersiva, com sincronização em tempo real, automatização de cálculos complexos e ferramentas dedicadas para streaming.

## ✨ Principais Funcionalidades

* **Fichas de Personagem Automatizadas:** Cálculos automáticos de PV, PE, Sanidade, Limites de Poderes, Perícias Veteranas, Defesa e Carga (Peso) baseados no NEX, Classe, Trilha e Origem.
* **Sincronização em Tempo Real:** Todas as alterações nas fichas, movimentação de tokens e mensagens são refletidas instantaneamente para todos os jogadores na sala, garantindo uma fluidez perfeita.
* **Modo Streamer (Visão para OBS):** Um ecrã limpo dedicado apenas ao mapa e às pistas, ocultando barras de ferramentas e informações secretas do Mestre durante as transmissões.
* **Painel do Mestre (GM Panel):** Controlo total sobre a mesa. O Mestre pode aplicar buffs/nerfs diretos (PV, PE, SAN), mudar a patente dos jogadores, e invocar ameaças do Bestiário diretamente para o mapa.
* **Sistema de Investigação e Handouts:** Envie imagens e pistas diretamente para o ecrã dos jogadores com um clique. Os jogadores podem guardar essas pistas no seu próprio "Mural de Investigação".
* **Mapa Tático (Grid):** Movimentação de tokens sincronizada, ajustes de escala para diferentes tamanhos de criaturas (Grande, Enorme, Colossal) e suporte a mapas personalizados.
* **Chat e Rolagem de Dados Inteligente:** Rolagens automatizadas com base nas perícias e armas diretamente da ficha. Inclui cálculos de modificadores, penalidades e efeitos sonoros para sucessos críticos.
* **Exportação em PDF:** Guarde o progresso gerando um PDF completo e estilizado da ficha do personagem.
* **Nivelamento Automático:** Deteção automática de aumento de NEX com alertas visuais e sonoros para o nível alcançado (Level Up).

## 🛠️ Tecnologias Utilizadas

* **Frontend:** React.js, React Router DOM
* **Estilização:** Tailwind CSS, Shadcn/UI (Radix UI), Lucide Icons
* **Backend/Base de Dados:** Firebase (Firestore, Authentication)
* **Utilitários:** jsPDF e html2canvas (para exportação de fichas), Sonner (para notificações/toasts)

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
Certifique-se de ter o [Node.js](https://nodejs.org/) instalado no seu computador.

### 1. Instalação
Clone este repositório e instale as dependências:
```bash
git clone [https://github.com/seu-usuario/rpg-facil.git](https://github.com/seu-usuario/rpg-facil.git)
cd rpg-facil
npm install
