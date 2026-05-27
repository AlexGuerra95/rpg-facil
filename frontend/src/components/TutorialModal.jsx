import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

import {
  BookOpen,
  User,
  Shield,
  Crown,
  MousePointer2,
  Crosshair,
  Zap,
  Sparkles,
  Package,
  Map,
  Camera,
  Lock,
  Users,
  Search,
  MessageSquare,
  Dices,
  ArrowRight,
  Wrench,
  Skull,
  Eye,
  Smartphone,
  Swords,
  CheckCircle2,
  DoorOpen,
  ScrollText,
  Hand,
  Wifi,
  Target,
  FileText
} from 'lucide-react';

const TutorialModal = ({ isOpen, onClose }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] max-w-6xl h-[90vh] w-[95vw] md:w-full flex flex-col p-0 shadow-2xl overflow-hidden">

        {/* HEADER */}
        <DialogHeader className="p-4 md:p-6 border-b border-[#2a2a2a] bg-[#0f0f0f] shrink-0">
          <DialogTitle className="text-2xl md:text-3xl text-white font-serif flex items-center gap-3">
            <div className="bg-[#b91c1c] p-2 rounded-lg shadow-[0_0_15px_rgba(185,28,28,0.3)]">
              <BookOpen className="text-white w-5 h-5 md:w-6 md:h-6" />
            </div>

            <div>
              <span className="block leading-none">
                Manual de Campo
              </span>

              <span className="text-[#555] text-[10px] md:text-xs font-sans font-normal uppercase tracking-widest">
                Protocolo v4.0 // Ordo Realitas
              </span>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-hidden flex flex-col md:flex-row min-h-0">

          <Tabs defaultValue="inicio" className="flex-1 flex flex-col md:flex-row min-h-0">

            {/* SIDEBAR */}
            <div className="w-full md:w-80 bg-[#0f0f0f] border-b md:border-b-0 md:border-r border-[#2a2a2a] p-2 md:p-4 overflow-x-auto md:overflow-y-auto shrink-0 scrollbar-hide">

              <TabsList className="flex flex-row md:flex-col h-auto bg-transparent gap-2 w-max md:w-full justify-start">

                <TabsTrigger
                  value="inicio"
                  className="justify-center md:justify-start px-3 md:px-4 py-3 data-[state=active]:bg-[#2a2a2a] text-gray-400 data-[state=active]:text-white rounded-lg transition-all whitespace-nowrap text-xs md:text-sm"
                >
                  <Shield size={16} className="mr-2 text-blue-400" />
                  Início
                </TabsTrigger>

                <TabsTrigger
                  value="primeira"
                  className="justify-center md:justify-start px-3 md:px-4 py-3 data-[state=active]:bg-[#2a2a2a] text-gray-400 data-[state=active]:text-white rounded-lg transition-all whitespace-nowrap text-xs md:text-sm"
                >
                  <DoorOpen size={16} className="mr-2 text-green-400" />
                  Sobre a Sessão
                </TabsTrigger>

                <TabsTrigger
                  value="ficha"
                  className="justify-center md:justify-start px-3 md:px-4 py-3 data-[state=active]:bg-[#2a2a2a] text-gray-400 data-[state=active]:text-white rounded-lg transition-all whitespace-nowrap text-xs md:text-sm"
                >
                  <User size={16} className="mr-2 text-green-400" />
                  Gestão do Agente
                </TabsTrigger>

                <TabsTrigger
                  value="inventario"
                  className="justify-center md:justify-start px-3 md:px-4 py-3 data-[state=active]:bg-[#2a2a2a] text-gray-400 data-[state=active]:text-white rounded-lg transition-all whitespace-nowrap text-xs md:text-sm"
                >
                  <Package size={16} className="mr-2 text-yellow-400" />
                  Inventário
                </TabsTrigger>

                <TabsTrigger
                  value="mesa"
                  className="justify-center md:justify-start px-3 md:px-4 py-3 data-[state=active]:bg-[#2a2a2a] text-gray-400 data-[state=active]:text-white rounded-lg transition-all whitespace-nowrap text-xs md:text-sm"
                >
                  <Map size={16} className="mr-2 text-blue-500" />
                  Mesa Tática
                </TabsTrigger>

                <TabsTrigger
                  value="combate"
                  className="justify-center md:justify-start px-3 md:px-4 py-3 data-[state=active]:bg-[#2a2a2a] text-gray-400 data-[state=active]:text-white rounded-lg transition-all whitespace-nowrap text-xs md:text-sm"
                >
                  <Swords size={16} className="mr-2 text-red-500" />
                  Combate
                </TabsTrigger>

                <TabsTrigger
                  value="automatico"
                  className="justify-center md:justify-start px-3 md:px-4 py-3 data-[state=active]:bg-[#2a2a2a] text-gray-400 data-[state=active]:text-white rounded-lg transition-all whitespace-nowrap text-xs md:text-sm"
                >
                  <Zap size={16} className="mr-2 text-yellow-500" />
                  Automação
                </TabsTrigger>

                <TabsTrigger
                  value="mobile"
                  className="justify-center md:justify-start px-3 md:px-4 py-3 data-[state=active]:bg-[#2a2a2a] text-gray-400 data-[state=active]:text-white rounded-lg transition-all whitespace-nowrap text-xs md:text-sm"
                >
                  <Smartphone size={16} className="mr-2 text-cyan-400" />
                  Mobile
                </TabsTrigger>

                <TabsTrigger
                  value="mestre"
                  className="justify-center md:justify-start px-3 md:px-4 py-3 data-[state=active]:bg-[#2a2a2a] text-gray-400 data-[state=active]:text-white rounded-lg transition-all whitespace-nowrap text-xs md:text-sm"
                >
                  <Crown size={16} className="mr-2 text-purple-500" />
                  Área do Mestre
                </TabsTrigger>

              </TabsList>
            </div>

            {/* CONTEÚDO */}
            <div className="flex-1 overflow-y-auto p-4 md:p-8 text-gray-300 bg-[#151515] custom-scrollbar min-h-0">

              {/* INICIO */}
              <TabsContent value="inicio" className="space-y-8 mt-0">

                <div>
                  <h3 className="text-3xl font-bold text-white mb-4 font-serif">
                    Bem-vindo à Ordo Realitas
                  </h3>

                  <p className="text-lg leading-relaxed text-gray-400">
                    O <strong>RPG FÁCIL</strong> é um VTT criado especificamente para campanhas de Ordem Paranormal.
                    Tudo funciona em tempo real: fichas, combate, investigação, handouts e mapas.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                  <div className="bg-[#0a0a0a] p-6 rounded-xl border border-[#333]">
                    <FileText className="text-blue-500 mb-4" />

                    <h4 className="text-white font-bold mb-2">
                      1. Monte seu Agente
                    </h4>

                    <p className="text-sm text-gray-400">
                      Crie personagens completos com cálculos automáticos de Ordem Paranormal.
                    </p>
                  </div>

                  <div className="bg-[#0a0a0a] p-6 rounded-xl border border-[#333]">
                    <Users className="text-green-500 mb-4" />

                    <h4 className="text-white font-bold mb-2">
                      2. Entre na Sala
                    </h4>

                    <p className="text-sm text-gray-400">
                      Use o código da mesa para entrar. Tudo é salvo automaticamente.
                    </p>
                  </div>

                  <div className="bg-[#0a0a0a] p-6 rounded-xl border border-[#333]">
                    <Dices className="text-red-500 mb-4" />

                    <h4 className="text-white font-bold mb-2">
                      3. Investigue
                    </h4>

                    <p className="text-sm text-gray-400">
                      Role testes, mova tokens, use handouts e sobreviva ao paranormal.
                    </p>
                  </div>

                </div>

              </TabsContent>

              {/* PRIMEIRA SESSÃO */}
              <TabsContent value="primeira" className="space-y-8 mt-0">

                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                    <ScrollText className="text-green-400" />
                    Primeira Sessão
                  </h3>

                  <p className="text-gray-400">
                    Guia rápido para começar a jogar.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">

                  {/* JOGADORES */}
                  <div className="bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl p-6">

                    <h4 className="text-green-400 font-bold text-lg mb-4">
                      Jogadores
                    </h4>

                    <div className="space-y-4">

                      <div className="flex gap-3">
                        <CheckCircle2 className="text-green-500 shrink-0 mt-1" />
                        <div>
                          <strong className="text-white">
                            Entre na Sala
                          </strong>

                          <p className="text-sm text-gray-400">
                            Digite o código enviado pelo mestre.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <CheckCircle2 className="text-green-500 shrink-0 mt-1" />
                        <div>
                          <strong className="text-white">
                            Configure sua Ficha
                          </strong>

                          <p className="text-sm text-gray-400">
                            Escolha atributos, perícias, equipamentos e imagem do personagem.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <CheckCircle2 className="text-green-500 shrink-0 mt-1" />
                        <div>
                          <strong className="text-white">
                            Arraste seu Token
                          </strong>

                          <p className="text-sm text-gray-400">
                            Todos verão sua movimentação em tempo real.
                          </p>
                        </div>
                      </div>

                    </div>

                  </div>

                  {/* MESTRE */}
                  <div className="bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl p-6">

                    <h4 className="text-purple-400 font-bold text-lg mb-4">
                      Mestre
                    </h4>

                    <div className="space-y-4">

                      <div className="flex gap-3">
                        <CheckCircle2 className="text-purple-500 shrink-0 mt-1" />
                        <div>
                          <strong className="text-white">
                            Crie uma Sala
                          </strong>

                          <p className="text-sm text-gray-400">
                            Compartilhe o código com os jogadores.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <CheckCircle2 className="text-purple-500 shrink-0 mt-1" />
                        <div>
                          <strong className="text-white">
                            Configure o Mapa
                          </strong>

                          <p className="text-sm text-gray-400">
                            Use imagens para definir o cenário da sessão.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <CheckCircle2 className="text-purple-500 shrink-0 mt-1" />
                        <div>
                          <strong className="text-white">
                            Controle o Paranormal
                          </strong>

                          <p className="text-sm text-gray-400">
                            Use bestiário, handouts e combate em tempo real.
                          </p>
                        </div>
                      </div>

                    </div>

                  </div>

                </div>

              </TabsContent>

              {/* FICHA */}
              <TabsContent value="ficha" className="space-y-8 mt-0">

                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                    <User className="text-green-400" />
                    Gestão do Agente
                  </h3>

                  <p className="text-gray-400">
                    Personalização visual e mecânica do personagem.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">

                  <div className="border border-[#2a2a2a] bg-[#0a0a0a] p-6 rounded-lg">

                    <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                      <Camera className="text-blue-400" />
                      Estúdio de Token
                    </h4>

                    <ul className="space-y-3 text-sm text-gray-400">

                      <li className="flex gap-2">
                        <Camera size={16} className="text-blue-400 mt-1 shrink-0" />
                        Clique no ícone de câmera na ficha para editar sua imagem.
                      </li>

                      <li className="flex gap-2">
                        <Sparkles size={16} className="text-yellow-400 mt-1 shrink-0" />
                        Use imagens PNG transparentes e de corpo completo para melhores resultados.
                      </li>

                    </ul>

                  </div>

                  <div className="border border-[#2a2a2a] bg-[#0a0a0a] p-6 rounded-lg">

                    <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                      <Zap className="text-purple-400" />
                      Automação
                    </h4>

                    <ul className="space-y-3 text-sm text-gray-400">

                      <li className="flex gap-2">
                        <ArrowRight size={14} className="mt-1 shrink-0" />
                        O sistema limita perícias automaticamente.
                      </li>

                      <li className="flex gap-2">
                        <ArrowRight size={14} className="mt-1 shrink-0" />
                        Rituais e círculos são calculados por NEX.
                      </li>

                      <li className="flex gap-2">
                        <ArrowRight size={14} className="mt-1 shrink-0" />
                        PV, PE e SAN atualizam automaticamente.
                      </li>

                    </ul>

                  </div>

                </div>

              </TabsContent>

              {/* INVENTÁRIO */}
              <TabsContent value="inventario" className="space-y-8 mt-0">

                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                    <Package className="text-yellow-400" />
                    Arsenal e Logística
                  </h3>

                  <p className="text-gray-400">
                    Controle completo de equipamentos e categorias.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">

                  <div className="bg-[#0a0a0a] p-5 rounded-xl border border-[#333]">

                    <strong className="text-white block mb-3">
                      Categorias e Patente
                    </strong>

                    <p className="text-sm text-gray-400 mb-4">
                      O sistema verifica automaticamente se sua patente suporta os itens carregados.
                    </p>

                    <div className="flex gap-2">
                      <span className="bg-[#151515] border border-[#333] px-2 py-1 rounded text-xs">
                        CAT I
                      </span>

                      <span className="bg-[#151515] border border-[#333] px-2 py-1 rounded text-xs">
                        CAT II
                      </span>

                      <span className="bg-[#151515] border border-[#333] px-2 py-1 rounded text-xs">
                        CAT III
                      </span>

                      <span className="bg-[#151515] border border-[#333] px-2 py-1 rounded text-xs">
                        CAT IV
                      </span>
                    </div>

                  </div>

                  <div className="bg-[#0a0a0a] p-5 rounded-xl border border-[#333]">

                    <strong className="text-white block mb-3">
                      Ações de Item
                    </strong>

                    <ul className="space-y-3 text-sm text-gray-400">

                      <li className="flex gap-2">
                        <Wrench className="text-yellow-400 w-4 h-4 mt-1 shrink-0" />
                        Modifique armas usando acessórios.
                      </li>

                      <li className="flex gap-2">
                        <Shield className="text-green-400 w-4 h-4 mt-1 shrink-0" />
                        Itens equipados aplicam bônus automaticamente.
                      </li>

                    </ul>

                  </div>

                </div>

              </TabsContent>

              {/* MESA */}
              <TabsContent value="mesa" className="space-y-8 mt-0">

                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                    <Map className="text-blue-500" />
                    Mesa Tática
                  </h3>

                  <p className="text-gray-400">
                    Navegação, movimentação e investigação.
                  </p>
                </div>

                <div className="space-y-4">

                  <div className="bg-[#0f0f0f] p-5 rounded-lg border border-[#2a2a2a]">

                    <strong className="text-white flex items-center gap-2 mb-3">
                      <MousePointer2 className="text-blue-500" />
                      Navegação
                    </strong>

                    <ul className="text-sm text-gray-400 space-y-2">
                      <li>• Use a roda do mouse para zoom.</li>
                      <li>• Arraste áreas vazias para mover o mapa.</li>
                      <li>• Arraste tokens normalmente.</li>
                    </ul>

                  </div>

                  <div className="bg-[#0f0f0f] p-5 rounded-lg border border-[#2a2a2a]">

                    <strong className="text-white flex items-center gap-2 mb-3">
                      <MessageSquare className="text-yellow-400" />
                      Comunicação
                    </strong>

                    <ul className="text-sm text-gray-400 space-y-2">
                      <li>• Use o chat público para comunicação geral.</li>
                      <li>• Use sussurros para mensagens privadas.</li>
                      <li>• O botão de dados permite rolagens rápidas.</li>
                    </ul>

                  </div>

                </div>

              </TabsContent>

              {/* COMBATE */}
              <TabsContent value="combate" className="space-y-8 mt-0">

                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                    <Crosshair className="text-red-500" />
                    Combate Automatizado
                  </h3>

                  <p className="text-gray-400">
                    O sistema calcula ataques e danos automaticamente.
                  </p>
                </div>

                <div className="bg-[#1a0505] border border-red-900/40 p-6 rounded-lg">

                  <h4 className="text-red-400 font-bold mb-3">
                    Combate 1-Clique
                  </h4>

                  <ul className="list-disc list-inside text-sm text-gray-400 space-y-2">

                    <li>Abra a aba de armas.</li>

                    <li>Clique em <strong>ATACAR</strong>.</li>

                    <li>
                      O sistema rola acerto, dano e crítico automaticamente.
                    </li>

                  </ul>

                </div>

              </TabsContent>

              {/* AUTOMAÇÃO */}
              <TabsContent value="automatico" className="space-y-8 mt-0">

                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                    <Zap className="text-yellow-500" />
                    O Sistema Faz Sozinho
                  </h3>

                  <p className="text-gray-400">
                    O RPG Fácil automatiza grande parte das regras.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">

                  {[
                    'PV, PE e SAN automáticos',
                    'Defesa automática',
                    'Crítico automático',
                    'Limite de perícias',
                    'Categorias automáticas',
                    'Bônus temporários',
                    'Redução de dano',
                    'Sincronização em tempo real'
                  ].map((item) => (
                    <div
                      key={item}
                      className="bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg p-4 flex items-center gap-3"
                    >
                      <CheckCircle2 className="text-green-500 shrink-0" />

                      <span className="text-sm text-gray-300">
                        {item}
                      </span>
                    </div>
                  ))}

                </div>

              </TabsContent>

              {/* MOBILE */}
              <TabsContent value="mobile" className="space-y-8 mt-0">

                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                    <Smartphone className="text-cyan-400" />
                    Uso no Celular
                  </h3>

                  <p className="text-gray-400">
                    O sistema funciona totalmente no mobile.
                  </p>
                </div>

                <div className="space-y-4">

                  <div className="bg-[#0a0a0a] p-5 rounded-lg border border-[#2a2a2a]">

                    <strong className="text-white flex items-center gap-2 mb-2">
                      <Hand className="text-cyan-400" />
                      Gestos
                    </strong>

                    <ul className="text-sm text-gray-400 space-y-2">
                      <li>• Use pinça para zoom.</li>
                      <li>• Arraste para mover o mapa.</li>
                      <li>• Tokens podem ser movidos normalmente.</li>
                    </ul>

                  </div>

                </div>

              </TabsContent>

              {/* MESTRE */}
              <TabsContent value="mestre" className="space-y-8 mt-0">

                <div>
                  <h3 className="text-2xl font-bold text-purple-500 mb-2 flex items-center gap-2">
                    <Crown />
                    Ferramentas do Narrador
                  </h3>

                  <p className="text-gray-400">
                    Controle completo da sessão.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">

                  <div className="bg-[#0a0a0a] p-5 rounded border border-[#333]">

                    <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                      <Skull className="text-red-400" />
                      Bestiário
                    </h4>

                    <ul className="space-y-2 text-sm text-gray-400">
                      <li>• Invoque criaturas prontas.</li>
                      <li>• Use imagens próprias.</li>
                      <li>• Status ocultos para jogadores.</li>
                    </ul>

                  </div>

                  <div className="bg-[#0a0a0a] p-5 rounded border border-[#333]">

                    <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                      <Search className="text-yellow-400" />
                      Handouts
                    </h4>

                    <ul className="space-y-2 text-sm text-gray-400">
                      <li>• Envie imagens para todos.</li>
                      <li>• Jogadores podem salvar pistas.</li>
                      <li>• Upload ilimitado.</li>
                    </ul>

                  </div>

                  <div className="bg-[#0a0a0a] p-5 rounded border border-[#333]">

                    <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                      <Map className="text-blue-400" />
                      Controle de Mapa
                    </h4>

                    <ul className="space-y-2 text-sm text-gray-400">
                      <li>• Troque mapas em tempo real.</li>
                      <li>• Controle grid e escala.</li>
                      <li>• Ajuste tamanho dos tokens.</li>
                    </ul>

                  </div>

                  <div className="bg-[#0a0a0a] p-5 rounded border border-[#333]">

                    <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                      <Lock className="text-green-400" />
                      Sala Segura
                    </h4>

                    <p className="text-sm text-gray-400">
                      Tranque a sessão para impedir entrada de novos usuários.
                    </p>

                  </div>

                </div>

              </TabsContent>

            </div>

          </Tabs>

        </div>

      </DialogContent>
    </Dialog>
  );
};

export default TutorialModal;