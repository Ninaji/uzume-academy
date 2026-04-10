# 📋 Tasks — Uzume Academy

> Acompanhamento de tarefas, bugs e melhorias do projeto.

---

## 🐛 Bugs Encontrados

### [CORRIGIDO] Mapa quebrado — marcadores de NPC
- **Data**: 2026-04-09
- **Descrição**: O indicador de NPC no mapa usava `.map-node-uzume` hardcoded para uma personagem só. Com a expansão para múltiplos NPCs (Lynn, Frosty), precisou ser refatorado para `.map-node-npcs` com múltiplos `.map-node-npc`.
- **Fix**: Atualizado `map.js` para usar `getAllNpcLocations()` e gerar marcadores por NPC. CSS atualizado em `css/map.css`.

### [CORRIGIDO] Sprite fixo durante diálogo
- **Data**: 2026-04-09
- **Descrição**: O `<img id="char-sprite">` sempre apontava para `uzume.png`, não mudava ao conversar com outro NPC.
- **Fix**: `talkToNpc()` em `map.js` agora define `charImg.src = npc.sprite` dinamicamente.

---

## ✅ Concluído

- [x] Recorte de imagens — Lynn e Frosty (rembg background removal)
- [x] Fichas de personagem em branco (project/docs/characters/)
- [x] Sistema multi-NPC em schedules.js
- [x] Atualização de characters.js com funções genéricas
- [x] Map nodes com indicadores multi-NPC
- [x] Botões de conversa por NPC
- [x] Diálogos placeholder para Lynn e Frosty
- [x] Sprite swap dinâmico no diálogo

---

## 🔜 A Fazer

### Prioridade Alta
- [ ] Preencher fichas de personagem (user): `project/docs/characters/lynn.md`, `frosty.md`, `uzume.md`
- [ ] Implementar diálogos contextuais para Lynn e Frosty (baseado nas fichas)
- [ ] Sistema de afinidade por NPC (atualmente só `G.affection` para Uzume)
- [ ] Refatorar `minigames.js` (497 linhas) em submódulos

### Prioridade Média
- [ ] Adicionar SFX e BGM
- [ ] Implementar sistema de roupas no armário
- [ ] Balancear XP nos minigames
- [ ] Adicionar mais eventos condicionais

### Prioridade Baixa
- [ ] Tela de galeria de personagens
- [ ] Save slots múltiplos
- [ ] Conquistas/achievements

---

## 📝 Observações Técnicas

### Estrutura de Personagens
```
assets/characters/
├── uzume.png    (sprite original, 2MB)
├── lynn.png     (recortado por rembg, 371x800)
└── frosty.png   (recortado por rembg, 905x800)
```

### Fichas (para user preencher)
```
project/docs/characters/
├── uzume.md     (parcialmente pré-preenchido)
├── lynn.md      (em branco)
└── frosty.md    (em branco)
```

### Schedule Atual (provisório)
| NPC    | Manhã      | Dia        | Tarde      | Noite      | Madrugada  |
|--------|------------|------------|------------|------------|------------|
| Uzume  | Biblioteca | Jardim     | Corredor   | Terraço    | Dormitório |
| Lynn   | Jardim     | Biblioteca | Jardim     | Corredor   | Dormitório |
| Frosty | Terraço    | Corredor   | Biblioteca | Terraço    | Terraço    |
