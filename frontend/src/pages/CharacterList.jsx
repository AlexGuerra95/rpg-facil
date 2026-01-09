import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../contexts/GameContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/dialog';
import { ArrowLeft, Edit, Loader2, FileText, Trash2, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';

// PDF
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

// DADOS
import { CLASSES } from '../data/classes';
import { ORIGINS } from '../data/origins';
import { SKILLS } from '../data/skills';
import { CLASS_ABILITIES } from '../data/classAbilities';
import { POWERS } from '../data/powers';
import { calculateDerivedStats, getPatentData, getPowerLimit } from '../utils/calculations';

const CharacterList = () => {
  const navigate = useNavigate();
  const { loadCharacters, characters, deleteCharacter } = useGame();
  const [downloadingId, setDownloadingId] = useState(null);
  
  // Estado para o modal de confirmação de deleção
  const [deleteModal, setDeleteModal] = useState({ open: false, character: null });
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    loadCharacters();
  }, []);

  // ============================================================
  // FUNÇÃO DE DELETAR FICHA
  // ============================================================
  const handleDeleteClick = (char, e) => {
    e.stopPropagation();
    setDeleteModal({ open: true, character: char });
  };

  const confirmDelete = async () => {
    if (!deleteModal.character) return;
    
    setIsDeleting(true);
    try {
      await deleteCharacter(deleteModal.character.id);
      toast.success(`Ficha "${deleteModal.character.name}" deletada com sucesso!`);
      setDeleteModal({ open: false, character: null });
      loadCharacters(); // Recarrega a lista
    } catch (error) {
      console.error("Erro ao deletar:", error);
      toast.error("Erro ao deletar ficha.");
    } finally {
      setIsDeleting(false);
    }
  };

  // ============================================================
  // FUNÇÃO QUE GERA O HTML DE CADA PÁGINA (TEMA ESCURO)
  // ============================================================
  const generatePageHTML = (char, pageNum) => {
    const stats = calculateDerivedStats(char) || {};
    const patent = getPatentData?.(char) || { name: 'Recruta', credit: 'Baixo' };
    const cls = CLASSES?.[char.classId] || { name: char.classId || 'Classe', abilities: [] };
    const origin = ORIGINS?.[char.originId] || { name: char.originId || 'Origem' };

    // === ESTILOS BASE (DARK THEME) ===
    const baseStyle = `
      width: 794px;
      height: 1123px;
      padding: 40px;
      box-sizing: border-box;
      background: linear-gradient(135deg, #0a0a0a 0%, #1a0f0f 50%, #0f0a0a 100%);
      font-family: 'Segoe UI', Arial, sans-serif;
      color: #ffffff;
      position: relative;
    `;

    const titleStyle = `
      font-size: 18px;
      font-weight: bold;
      color: #ffffff;
      border-bottom: 3px solid #b91c1c;
      padding-bottom: 8px;
      margin-bottom: 20px;
      text-transform: uppercase;
      letter-spacing: 1px;
    `;

    const sectionTitleStyle = `
      font-size: 14px;
      font-weight: bold;
      color: #888;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 12px;
      margin-top: 25px;
      display: flex;
      align-items: center;
      gap: 8px;
    `;

    const footer = `
      <div style="position: absolute; bottom: 20px; left: 40px; right: 40px; display: flex; justify-content: space-between; font-size: 10px; color: #555;">
        <span style="color: #b91c1c; font-weight: bold;">${char.name || 'Agente'}</span>
        <span>Página ${pageNum}/6 • RPG FÁCIL</span>
      </div>
    `;

    // ========== PÁGINA 1 - BÁSICO ==========
    if (pageNum === 1) {
      return `
        <div style="${baseStyle}">
          <!-- HEADER -->
          <div style="display: flex; gap: 20px; align-items: center; padding-bottom: 25px; margin-bottom: 25px; border-bottom: 2px solid #2a2a2a;">
            <div style="width: 110px; height: 110px; border-radius: 50%; background: #0a0a0a; border: 4px solid #b91c1c; overflow: hidden; flex-shrink: 0; box-shadow: 0 0 20px rgba(185, 28, 28, 0.3);">
              ${char.profilePicture 
                ? `<img src="${char.profilePicture}" style="width:100%;height:100%;object-fit:cover;object-position:${char.avatarPositionX || 50}% ${char.avatarPositionY || 20}%;transform:scale(${char.avatarScale || 1});" crossorigin="anonymous"/>` 
                : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:48px;color:#b91c1c;font-weight:bold;">${(char.name || '?')[0]}</div>`
              }
            </div>
            <div style="flex: 1;">
              <h1 style="margin:0;font-size:36px;text-transform:uppercase;color:#fff;letter-spacing:2px;text-shadow: 2px 2px 4px rgba(0,0,0,0.5);">${char.name || 'SEM NOME'}</h1>
              <div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap;">
                <span style="background:#b91c1c;color:#fff;padding:6px 14px;border-radius:4px;font-size:12px;font-weight:bold;">${cls.name}</span>
                <span style="background:linear-gradient(135deg, #b91c1c, #7f1d1d);color:#fff;padding:6px 14px;border-radius:4px;font-size:12px;font-weight:bold;box-shadow: 0 2px 8px rgba(185,28,28,0.4);">NEX ${char.nex || 5}%</span>
                <span style="background:#1a1a1a;color:#facc15;padding:6px 14px;border-radius:4px;font-size:12px;border:1px solid #facc15;">${origin.name}</span>
                ${char.trail ? `<span style="background:#1a1a1a;color:#10b981;padding:6px 14px;border-radius:4px;font-size:12px;border:1px solid #10b981;">${char.trail}</span>` : ''}
              </div>
              <div style="margin-top:15px;display:flex;align-items:center;gap:10px;">
                <span style="background:#0f0f0f;border:1px solid #facc15;padding:8px 15px;border-radius:6px;">
                  <span style="color:#facc15;font-size:11px;font-weight:bold;">⭐ PATENTE:</span>
                  <span style="color:#fff;font-size:13px;margin-left:8px;font-weight:bold;">${patent.name}</span>
                  <span style="color:#888;font-size:11px;margin-left:8px;">(${patent.credit})</span>
                </span>
              </div>
            </div>
          </div>

          <!-- ATRIBUTOS -->
          <h2 style="${titleStyle}">Atributos</h2>
          <div style="display:flex;justify-content:space-between;background:#0f0f0f;padding:20px 15px;border-radius:12px;margin-bottom:25px;border:1px solid #2a2a2a;">
            ${Object.entries(char.attributes || {}).map(([k,v]) => `
              <div style="text-align:center;flex:1;">
                <div style="font-size:11px;color:#888;text-transform:uppercase;font-weight:bold;letter-spacing:1px;">${k}</div>
                <div style="font-size:36px;font-weight:900;color:#b91c1c;text-shadow: 0 0 10px rgba(185,28,28,0.3);">${v}</div>
              </div>
            `).join('')}
          </div>

          <!-- STATUS -->
          <h2 style="${titleStyle}">Status</h2>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;">
            <div style="background:#0f0f0f;border:2px solid #b91c1c;padding:20px 10px;text-align:center;border-radius:10px;box-shadow:0 0 15px rgba(185,28,28,0.2);">
              <div style="font-size:32px;font-weight:bold;color:#b91c1c;">${stats.pv || 0}</div>
              <div style="font-size:10px;color:#fca5a5;text-transform:uppercase;font-weight:bold;margin-top:5px;">Pontos de Vida</div>
            </div>
            <div style="background:#0f0f0f;border:2px solid #3b82f6;padding:20px 10px;text-align:center;border-radius:10px;box-shadow:0 0 15px rgba(59,130,246,0.2);">
              <div style="font-size:32px;font-weight:bold;color:#3b82f6;">${stats.pe || 0}</div>
              <div style="font-size:10px;color:#93c5fd;text-transform:uppercase;font-weight:bold;margin-top:5px;">Pontos de Esforço</div>
            </div>
            <div style="background:#0f0f0f;border:2px solid #facc15;padding:20px 10px;text-align:center;border-radius:10px;box-shadow:0 0 15px rgba(250,204,21,0.2);">
              <div style="font-size:32px;font-weight:bold;color:#facc15;">${stats.san || 0}</div>
              <div style="font-size:10px;color:#fde68a;text-transform:uppercase;font-weight:bold;margin-top:5px;">Sanidade</div>
            </div>
            <div style="background:#0f0f0f;border:2px solid #10b981;padding:20px 10px;text-align:center;border-radius:10px;box-shadow:0 0 15px rgba(16,185,129,0.2);">
              <div style="font-size:32px;font-weight:bold;color:#10b981;">${stats.defense || 0}</div>
              <div style="font-size:10px;color:#6ee7b7;text-transform:uppercase;font-weight:bold;margin-top:5px;">Defesa</div>
            </div>
          </div>

          <!-- INFO EXTRA -->
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:25px;background:#0f0f0f;padding:15px;border-radius:8px;border:1px solid #2a2a2a;">
            <div style="text-align:center;">
              <div style="font-size:10px;color:#666;text-transform:uppercase;">Deslocamento</div>
              <div style="font-size:20px;font-weight:bold;color:#fff;">${stats.speed || 9}m</div>
            </div>
            <div style="text-align:center;border-left:1px solid #2a2a2a;border-right:1px solid #2a2a2a;">
              <div style="font-size:10px;color:#666;text-transform:uppercase;">Carga Máxima</div>
              <div style="font-size:20px;font-weight:bold;color:#fff;">${stats.maxLoad || (char.attributes?.for || 1) * 5}</div>
            </div>
            <div style="text-align:center;">
              <div style="font-size:10px;color:#666;text-transform:uppercase;">Resistências</div>
              <div style="font-size:20px;font-weight:bold;color:#fff;">${char.resistances || '—'}</div>
            </div>
          </div>

          ${footer}
        </div>
      `;
    }

    // ========== PÁGINA 2 - HABILIDADES ==========
    if (pageNum === 2) {
      const classAbilities = (CLASS_ABILITIES?.[char.classId] || [])
        .filter(ab => (char.nex || 5) >= (ab.nex || 0));

      const trailKey = char.trail ? char.trail.toLowerCase() : null;
      const trailAbilities = trailKey && CLASS_ABILITIES?.[trailKey]
        ? CLASS_ABILITIES[trailKey].filter(ab => (char.nex || 5) >= (ab.nex || 0))
        : [];

      const chosenClassPowers = (char.powers || [])
        .map(id => POWERS?.find(p => p.id === id))
        .filter(p => p && p.class === char.classId);

      const customAbilities = char.customClassAbilities || [];

      const originPower = origin.powerName ? {
        name: origin.powerName,
        description: origin.powerDescription
      } : null;

      const classAbilitiesHtml = classAbilities.length > 0 
        ? classAbilities.map(ab => `
            <div style="margin-bottom:12px;padding:12px;background:#0f0f0f;border:1px solid #2a2a2a;border-left:4px solid #3b82f6;border-radius:0 8px 8px 0;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <strong style="color:#3b82f6;font-size:13px;">${ab.name || 'Habilidade'}</strong>
                <div style="display:flex;gap:6px;">
                  ${ab.type === 'passive' ? '<span style="font-size:9px;background:#222;color:#888;padding:2px 6px;border-radius:3px;border:1px solid #333;">PASSIVA</span>' : ''}
                  ${ab.cost ? `<span style="font-size:9px;background:#facc15;color:#000;padding:2px 6px;border-radius:3px;font-weight:bold;">${ab.cost} PE</span>` : ''}
                </div>
              </div>
              <p style="margin:0;font-size:10px;color:#ccc;line-height:1.5;">${ab.description || ''}</p>
            </div>
          `).join('')
        : '<p style="color:#555;font-size:11px;font-style:italic;">Nenhuma habilidade de classe desbloqueada.</p>';

      const trailAbilitiesHtml = trailAbilities.length > 0
        ? `
          <div style="${sectionTitleStyle}">
            <span style="color:#10b981;">◆</span> Trilha: ${char.trail}
          </div>
          ${trailAbilities.map(ab => `
            <div style="margin-bottom:12px;padding:12px;background:#0f0f0f;border:1px solid #2a2a2a;border-left:4px solid #10b981;border-radius:0 8px 8px 0;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <strong style="color:#10b981;font-size:13px;">${ab.name || 'Habilidade'}</strong>
                <div style="display:flex;gap:6px;">
                  ${ab.type === 'passive' ? '<span style="font-size:9px;background:#222;color:#888;padding:2px 6px;border-radius:3px;border:1px solid #333;">PASSIVA</span>' : ''}
                  ${ab.cost ? `<span style="font-size:9px;background:#10b981;color:#000;padding:2px 6px;border-radius:3px;font-weight:bold;">${ab.cost} PE</span>` : ''}
                </div>
              </div>
              <p style="margin:0;font-size:10px;color:#ccc;line-height:1.5;">${ab.description || ''}</p>
            </div>
          `).join('')}
        `
        : '';

      const originHtml = originPower
        ? `
          <div style="${sectionTitleStyle}">
            <span style="color:#facc15;">◆</span> Origem: ${origin.name}
          </div>
          <div style="margin-bottom:12px;padding:12px;background:#0f0f0f;border:1px solid #2a2a2a;border-left:4px solid #facc15;border-radius:0 8px 8px 0;">
            <strong style="color:#facc15;font-size:13px;display:block;margin-bottom:6px;">${originPower.name}</strong>
            <p style="margin:0;font-size:10px;color:#ccc;line-height:1.5;">${originPower.description || ''}</p>
          </div>
        `
        : '';

      const classPowersHtml = chosenClassPowers.length > 0
        ? `
          <div style="${sectionTitleStyle}">
            <span style="color:#eab308;">◆</span> Poderes de Classe Escolhidos
          </div>
          ${chosenClassPowers.map(p => `
            <div style="margin-bottom:12px;padding:12px;background:#0f0f0f;border:1px solid #eab308;border-left:4px solid #eab308;border-radius:0 8px 8px 0;">
              <strong style="color:#facc15;font-size:13px;display:block;margin-bottom:6px;">${p.name}</strong>
              <p style="margin:0;font-size:10px;color:#ccc;line-height:1.5;">${p.description || ''}</p>
              ${p.prerequisite ? `<p style="margin:5px 0 0;font-size:9px;color:#f87171;">Pré-requisito: ${p.prerequisite}</p>` : ''}
            </div>
          `).join('')}
        `
        : '';

      const customHtml = customAbilities.length > 0
        ? `
          <div style="${sectionTitleStyle}">
            <span style="color:#60a5fa;">◆</span> Habilidades Customizadas
          </div>
          ${customAbilities.map(ab => `
            <div style="margin-bottom:12px;padding:12px;background:#0f0f0f;border:1px solid #2a2a2a;border-left:4px solid #60a5fa;border-radius:0 8px 8px 0;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <strong style="color:#60a5fa;font-size:13px;">${ab.name}</strong>
                ${ab.cost ? `<span style="font-size:9px;background:#60a5fa;color:#000;padding:2px 6px;border-radius:3px;font-weight:bold;">${ab.cost} PE</span>` : ''}
              </div>
              <p style="margin:0;font-size:10px;color:#ccc;line-height:1.5;">${ab.description || ''}</p>
            </div>
          `).join('')}
        `
        : '';

      return `
        <div style="${baseStyle}">
          <h2 style="${titleStyle}">Habilidades de Classe — ${cls.name}</h2>
          ${classAbilitiesHtml}
          ${trailAbilitiesHtml}
          ${originHtml}
          ${classPowersHtml}
          ${customHtml}
          ${footer}
        </div>
      `;
    }

    // ========== PÁGINA 3 - PERÍCIAS ==========
    if (pageNum === 3) {
      const getSkillStyle = (degree) => {
        if (degree === 'Expert') return 'border-color: #dc2626; background: rgba(220,38,38,0.15);';
        if (degree === 'Veterano') return 'border-color: #f97316; background: rgba(249,115,22,0.15);';
        if (degree === 'Treinado') return 'border-color: #facc15; background: rgba(250,204,21,0.15);';
        return 'border-color: #2a2a2a; background: #0f0f0f;';
      };

      const getDegreeColor = (degree) => {
        if (degree === 'Expert') return '#dc2626';
        if (degree === 'Veterano') return '#f97316';
        if (degree === 'Treinado') return '#facc15';
        return '#555';
      };

      const skillsList = Object.entries(SKILLS || {}).map(([id, skill]) => {
        const degree = char.trainedSkills?.[id];
        const isTrained = !!degree;
        return `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;margin-bottom:6px;border-radius:6px;border:1px solid #2a2a2a;${getSkillStyle(degree)}">
            <div>
              <span style="font-size:11px;color:${isTrained ? '#fff' : '#888'};font-weight:${isTrained ? 'bold' : 'normal'};">${skill?.name || id}</span>
              <span style="font-size:9px;color:#555;margin-left:6px;">(${(skill?.attribute || '?').toUpperCase()})</span>
            </div>
            <span style="font-size:10px;font-weight:bold;color:${getDegreeColor(degree)};text-transform:uppercase;">
              ${degree || '—'}
            </span>
          </div>
        `;
      }).join('');

      const trainedCount = Object.values(char.trainedSkills || {}).filter(v => v).length;

      return `
        <div style="${baseStyle}">
          <h2 style="${titleStyle}">Perícias</h2>
          <div style="background:#0f0f0f;border:1px solid #2a2a2a;padding:10px 15px;border-radius:6px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;">
            <span style="color:#888;font-size:12px;">Perícias Treinadas</span>
            <span style="color:#facc15;font-weight:bold;font-size:14px;">${trainedCount}</span>
          </div>
          <div style="column-count:2;column-gap:20px;">
            ${skillsList}
          </div>
          ${footer}
        </div>
      `;
    }

    // ========== PÁGINA 4 - PODERES ==========
    if (pageNum === 4) {
      const allChosenPowerIds = char.powers || [];
      
      const allChosenPowers = allChosenPowerIds
        .map(id => POWERS?.find(p => p.id === id))
        .filter(p => p);

      const getElementColor = (element) => {
        if (!element) return { border: '#666', text: '#999', bg: 'rgba(100,100,100,0.1)' };
        const el = element.toLowerCase();
        const colors = {
          sangue: { border: '#dc2626', text: '#f87171', bg: 'rgba(220,38,38,0.15)' },
          morte: { border: '#6b7280', text: '#9ca3af', bg: 'rgba(107,114,128,0.15)' },
          conhecimento: { border: '#f59e0b', text: '#fbbf24', bg: 'rgba(245,158,11,0.15)' },
          energia: { border: '#a855f7', text: '#c084fc', bg: 'rgba(168,85,247,0.15)' },
          medo: { border: '#ffffff', text: '#ffffff', bg: 'rgba(255,255,255,0.1)' },
          geral: { border: '#666', text: '#999', bg: 'rgba(100,100,100,0.1)' }
        };
        return colors[el] || colors.geral;
      };

      const powersHtml = allChosenPowers.length > 0
        ? allChosenPowers.map(p => {
            const colors = getElementColor(p.element);
            return `
              <div style="margin-bottom:15px;padding:15px;background:#0f0f0f;border:1px solid #2a2a2a;border-left:4px solid ${colors.border};border-radius:0 8px 8px 0;">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;flex-wrap:wrap;gap:8px;">
                  <strong style="color:${colors.text};font-size:14px;">${p.name || 'Poder'}</strong>
                  <span style="font-size:9px;background:${colors.bg};color:${colors.text};padding:3px 8px;border-radius:4px;border:1px solid ${colors.border};text-transform:uppercase;">${p.element || 'Geral'}</span>
                </div>
                <p style="margin:0;font-size:11px;color:#ccc;line-height:1.5;">${p.description || ''}</p>
                ${p.prerequisite ? `<p style="margin:8px 0 0;font-size:9px;color:#f87171;">Pré-requisito: ${p.prerequisite}</p>` : ''}
              </div>
            `;
          }).join('')
        : '<p style="color:#555;font-style:italic;text-align:center;padding:40px;">Nenhum poder adquirido.</p>';

      const powerLimit = getPowerLimit?.(char.nex || 5) || Math.floor((char.nex || 5) / 15);

      return `
        <div style="${baseStyle}">
          <h2 style="${titleStyle}">Poderes</h2>
          <div style="background:#0f0f0f;border:1px solid #a855f7;padding:12px 15px;border-radius:8px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;">
            <span style="color:#a855f7;font-size:12px;">Poderes Escolhidos (Limite: NEX/15)</span>
            <span style="color:#facc15;font-weight:bold;font-size:16px;">${allChosenPowers.length} / ${powerLimit}</span>
          </div>
          
          ${char.affinity ? `
            <div style="background:linear-gradient(135deg, #1a0f1a, #0f0f0f);border:1px solid #a855f7;padding:12px 15px;border-radius:8px;margin-bottom:20px;display:flex;align-items:center;gap:10px;">
              <span style="font-size:18px;">⚡</span>
              <div>
                <span style="color:#a855f7;font-size:10px;text-transform:uppercase;">Afinidade Elemental</span>
                <div style="color:#fff;font-weight:bold;">${char.affinity}</div>
              </div>
            </div>
          ` : ''}
          
          ${powersHtml}
          ${footer}
        </div>
      `;
    }

    // ========== PÁGINA 5 - INVENTÁRIO ==========
    if (pageNum === 5) {
      const rows = (char.inventory || []).map(item => `
        <tr style="border-bottom:1px solid #2a2a2a;">
          <td style="padding:12px;color:#fff;font-size:12px;">${item.name || '-'}</td>
          <td style="padding:12px;text-align:center;color:#888;font-size:11px;">${item.category || '-'}</td>
          <td style="padding:12px;text-align:center;color:#facc15;font-size:12px;font-weight:bold;">${item.weight || item.slots || '-'}</td>
        </tr>
      `).join('') || '<tr><td colspan="3" style="text-align:center;color:#555;padding:30px;font-style:italic;">Inventário vazio</td></tr>';

      const totalWeight = (char.inventory || []).reduce((sum, item) => sum + (Number(item.weight) || Number(item.slots) || 0), 0);
      const maxLoad = stats.maxLoad || (char.attributes?.for || 1) * 5;

      return `
        <div style="${baseStyle}">
          <h2 style="${titleStyle}">Inventário</h2>
          
          <div style="display:flex;gap:15px;margin-bottom:20px;">
            <div style="background:#0f0f0f;border:1px solid #2a2a2a;padding:12px 20px;border-radius:8px;flex:1;">
              <span style="color:#666;font-size:10px;text-transform:uppercase;">Carga Atual</span>
              <div style="font-size:24px;font-weight:bold;color:${totalWeight > maxLoad ? '#dc2626' : '#facc15'};">${totalWeight}</div>
            </div>
            <div style="background:#0f0f0f;border:1px solid #2a2a2a;padding:12px 20px;border-radius:8px;flex:1;">
              <span style="color:#666;font-size:10px;text-transform:uppercase;">Limite</span>
              <div style="font-size:24px;font-weight:bold;color:#10b981;">${maxLoad}</div>
            </div>
          </div>

          <table style="width:100%;border-collapse:collapse;background:#0f0f0f;border-radius:8px;overflow:hidden;">
            <thead>
              <tr style="background:#1a1a1a;border-bottom:2px solid #b91c1c;">
                <th style="padding:12px;text-align:left;color:#fff;font-size:11px;text-transform:uppercase;letter-spacing:1px;">Item</th>
                <th style="padding:12px;text-align:center;color:#fff;font-size:11px;text-transform:uppercase;">Categoria</th>
                <th style="padding:12px;text-align:center;color:#fff;font-size:11px;text-transform:uppercase;">Espaços</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
          ${footer}
        </div>
      `;
    }

    // ========== PÁGINA 6 - RITUAIS ==========
    if (pageNum === 6) {
      const elementColors = {
        'Sangue': '#dc2626',
        'Morte': '#6b7280',
        'Conhecimento': '#f59e0b',
        'Energia': '#a855f7',
        'Medo': '#ffffff'
      };

      const rituals = (char.rituals || []).map(r => {
        const color = elementColors[r.element] || '#a855f7';
        return `
          <div style="margin-bottom:15px;padding:15px;background:#0f0f0f;border:1px solid #2a2a2a;border-radius:8px;border-top:3px solid ${color};">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <strong style="color:${color};font-size:14px;">${r.name || 'Ritual'}</strong>
              <div style="display:flex;gap:6px;">
                <span style="background:${color};color:${color === '#ffffff' ? '#000' : '#fff'};padding:3px 10px;border-radius:4px;font-size:10px;font-weight:bold;">${r.element || '?'}</span>
                <span style="background:#1a1a1a;color:#fff;padding:3px 10px;border-radius:4px;font-size:10px;border:1px solid #333;">${r.circle || 1}º Círculo</span>
              </div>
            </div>
            <div style="font-size:10px;color:#666;margin-bottom:8px;display:flex;gap:15px;flex-wrap:wrap;">
              <span><strong style="color:#888;">Execução:</strong> ${r.execution || '-'}</span>
              <span><strong style="color:#888;">Alcance:</strong> ${r.range || '-'}</span>
              <span><strong style="color:#888;">Duração:</strong> ${r.duration || '-'}</span>
            </div>
            <p style="margin:0;font-size:11px;color:#ccc;line-height:1.5;">${r.description || ''}</p>
          </div>
        `;
      }).join('') || '<p style="color:#555;text-align:center;padding:50px;font-style:italic;">Nenhum ritual aprendido.</p>';

      return `
        <div style="${baseStyle}">
          <h2 style="${titleStyle}">Rituais</h2>
          
          ${char.affinity ? `
            <div style="background:linear-gradient(135deg, #1a0f1a, #0f0f0f);border:1px solid #a855f7;padding:12px 15px;border-radius:8px;margin-bottom:20px;display:flex;align-items:center;gap:10px;">
              <span style="font-size:18px;">⚡</span>
              <div>
                <span style="color:#a855f7;font-size:10px;text-transform:uppercase;">Afinidade Elemental</span>
                <div style="color:#fff;font-weight:bold;">${char.affinity}</div>
              </div>
            </div>
          ` : ''}
          
          ${rituals}
          ${footer}
        </div>
      `;
    }

    return `<div style="${baseStyle}"><p style="color:#666;">Página ${pageNum}</p>${footer}</div>`;
  };

  // ============================================================
  // FUNÇÃO DE DOWNLOAD DO PDF
  // ============================================================
  const handleDownloadPDF = async (char, e) => {
    e.stopPropagation();
    setDownloadingId(char.id);
    
    let container = null;

    try {
      toast.info("Iniciando geração do PDF...");
      
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      for (let page = 1; page <= 6; page++) {
        toast.loading(`Página ${page}/6...`, { id: 'pdf-progress' });

        container = document.createElement('div');
        container.id = 'pdf-temp-container';
        container.style.cssText = `
          position: absolute;
          left: -9999px;
          top: 0;
          width: 794px;
          background: white;
        `;
        container.innerHTML = generatePageHTML(char, page);
        document.body.appendChild(container);

        await new Promise(r => setTimeout(r, 150));

        const element = container.firstElementChild;
        if (!element) throw new Error(`Elemento da página ${page} não encontrado`);

        const canvas = await html2canvas(element, {
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#0a0a0a',
          logging: false,
        });

        if (container && document.body.contains(container)) {
          document.body.removeChild(container);
          container = null;
        }

        const imgData = canvas.toDataURL('image/jpeg', 0.92);
        
        if (page > 1) {
          pdf.addPage();
        }
        
        pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      }

      toast.dismiss('pdf-progress');
      pdf.save(`${char.name || 'Ficha'}_Completa.pdf`);
      toast.success("PDF baixado com sucesso! 🎉");

    } catch (error) {
      console.error("Erro ao gerar PDF:", error);
      toast.dismiss('pdf-progress');
      toast.error(`Erro: ${error.message || 'Falha ao gerar PDF'}`);
    } finally {
      if (container && document.body.contains(container)) {
        document.body.removeChild(container);
      }
      const orphan = document.getElementById('pdf-temp-container');
      if (orphan) orphan.remove();
      
      setDownloadingId(null);
    }
  };

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a0f0f] to-[#0f0a0a] p-6">
      <div className="max-w-4xl mx-auto">
        <Button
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
                    className="bg-[#0f0f0f] border-[#2a2a2a] hover:border-[#b91c1c] cursor-pointer transition-all group"
                    onClick={() => navigate(`/character/${char.id}`)}
                  >
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-[#1a1a1a] flex items-center justify-center border border-[#333] group-hover:border-[#b91c1c] transition-colors overflow-hidden">
                          {char.profilePicture ? (
                            <img 
                              src={char.profilePicture} 
                              alt={char.name} 
                              className="w-full h-full object-cover"
                              style={{
                                objectPosition: `${char.avatarPositionX || 50}% ${char.avatarPositionY || 20}%`,
                                transform: `scale(${char.avatarScale || 1})`
                              }}
                            />
                          ) : (
                            <span className="text-gray-400 font-bold text-lg">
                              {char.name?.[0]?.toUpperCase() || '?'}
                            </span>
                          )}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white">{char.name || 'Sem Nome'}</h3>
                          <p className="text-sm text-gray-400">
                            {char.classId} | {char.originId} | NEX {char.nex}%
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-1">
                        {/* Botão PDF */}
                        <Button 
                          variant="ghost" 
                          size="icon"
                          disabled={downloadingId === char.id}
                          onClick={(e) => handleDownloadPDF(char, e)}
                          className="text-gray-400 hover:text-blue-400 hover:bg-blue-500/10"
                          title="Baixar Ficha em PDF"
                        >
                          {downloadingId === char.id ? (
                            <Loader2 className="animate-spin w-5 h-5"/>
                          ) : (
                            <FileText className="w-5 h-5" />
                          )}
                        </Button>
                        
                        {/* Botão Editar */}
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-gray-400 hover:text-white hover:bg-white/10"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/character/${char.id}`);
                          }}
                          title="Editar Ficha"
                        >
                          <Edit className="w-5 h-5" />
                        </Button>

                        {/* Botão Deletar */}
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-gray-400 hover:text-red-500 hover:bg-red-500/10"
                          onClick={(e) => handleDeleteClick(char, e)}
                          title="Deletar Ficha"
                        >
                          <Trash2 className="w-5 h-5" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ============================================================ */}
      {/* MODAL DE CONFIRMAÇÃO DE DELEÇÃO */}
      {/* ============================================================ */}
      <Dialog open={deleteModal.open} onOpenChange={(open) => setDeleteModal({ open, character: null })}>
        <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              Confirmar Exclusão
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Esta ação não pode ser desfeita.
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-4">
            <p className="text-white text-center">
              Tem certeza que deseja deletar a ficha
            </p>
            <p className="text-[#b91c1c] font-bold text-center text-xl mt-2">
              "{deleteModal.character?.name || 'Sem Nome'}"?
            </p>
            
            {deleteModal.character && (
              <div className="mt-4 p-3 bg-[#0f0f0f] rounded border border-[#2a2a2a] text-center">
                <p className="text-sm text-gray-400">
                  {deleteModal.character.classId} | {deleteModal.character.originId} | NEX {deleteModal.character.nex}%
                </p>
              </div>
            )}
          </div>

          <div className="flex gap-3 justify-end">
            <Button
              variant="outline"
              onClick={() => setDeleteModal({ open: false, character: null })}
              className="bg-[#0f0f0f] border-[#2a2a2a] text-white hover:bg-[#1a1a1a]"
              disabled={isDeleting}
            >
              Cancelar
            </Button>
            <Button
              onClick={confirmDelete}
              disabled={isDeleting}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {isDeleting ? (
                <>
                  <Loader2 className="animate-spin w-4 h-4 mr-2" />
                  Deletando...
                </>
              ) : (
                <>
                  <Trash2 className="w-4 h-4 mr-2" />
                  Deletar Ficha
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CharacterList;