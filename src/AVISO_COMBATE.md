# ⚠️ AVISO — NÃO MEXA NESTES ARQUIVOS SEM LER A DOCUMENTAÇÃO

Esta pasta contém o **sistema de combate** do Uzume Academy.
Os arquivos abaixo são interdependentes e foram ajustados com precisão visual e de lógica.
Alterações sem conhecimento do sistema inteiro podem quebrar silenciosamente o combate.

---

## Arquivos do Sistema de Combate

| Arquivo | Função | Risco de mexer |
|---------|--------|----------------|
| `src/battle.js` | Motor de combate (turnos, IA, resultado) | 🔴 Alto |
| `src/data/fighters.js` | Dados de lutadores, movimentos e inimigos | 🟡 Médio |
| `css/battle.css` | Layout e sprites da tela de batalha | 🟡 Médio |
| `index.html` (telas de batalha) | `#screen-partner-select`, `#screen-battle`, `#screen-battle-result` | 🔴 Alto |

---

## Antes de qualquer alteração, leia:

`project/docs/como_adicionar_novos_combates.md`

---

## O que é SEGURO fazer

- Adicionar novos **movimentos** em `MOVES{}` em `fighters.js`
- Adicionar novos **inimigos** no array `ENEMIES[]` em `fighters.js`
- Ajustar valores numéricos (HP, ataque, defesa, poder dos movimentos)
- Ajustar cores e sombras em `battle.css`

## O que é ARRISCADO fazer

- Alterar a estrutura de `battleState` em `battle.js`
- Mudar os IDs dos elementos HTML das telas de batalha
- Reorganizar o fluxo de fases (`player → partner_auto → enemy → end`)
- Mexer nos seletores CSS dos sprites sem entender o sistema de `data-character`
