import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../contexts/GameContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ArrowLeft, Edit } from 'lucide-react';

const CharacterList = () => {
  const navigate = useNavigate();
  const { loadCharacters, characters } = useGame();

  useEffect(() => {
    loadCharacters();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a0f0f] to-[#0f0a0a] p-6">
      <div className="max-w-4xl mx-auto">
        <Button
          data-testid="back-button"
          variant="ghost"
          onClick={() => navigate('/')}
          className="mb-6 text-gray-400 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar ao Lobby
        </Button>

        <Card className="bg-[#1a1a1a]/90 backdrop-blur-md border-[#2a2a2a]">
          <CardHeader>
            <CardTitle className="text-3xl text-white" style={{ fontFamily: 'EB Garamond, serif' }}>
              Suas Fichas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {characters.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-400 mb-4">Nenhuma ficha encontrada</p>
                  <Button
                    data-testid="create-first-character-button"
                    onClick={() => navigate('/character/new')}
                    className="bg-[#b91c1c] hover:bg-[#991b1b] text-white"
                  >
                    Criar Primeira Ficha
                  </Button>
                </div>
              ) : (
                characters.map((char) => (
                  <Card
                    key={char.id}
                    data-testid={`character-card-${char.id}`}
                    className="bg-[#0f0f0f] border-[#2a2a2a] hover:border-[#b91c1c] cursor-pointer transition-all"
                    onClick={() => navigate(`/character/${char.id}`)}
                  >
                    <CardContent className="p-4 flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-bold text-white">{char.name || 'Sem Nome'}</h3>
                        <p className="text-sm text-gray-400">
                          {char.classId} | {char.originId} | NEX {char.nex}%
                        </p>
                      </div>
                      <Edit className="w-5 h-5 text-gray-400" />
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CharacterList;
