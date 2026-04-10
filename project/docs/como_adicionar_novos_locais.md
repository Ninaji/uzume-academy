# Como Adicionar Novos Locais

A engine da Academia Uzume foi projetada para ser modular e extensível. Graças ao sistema de fundos dinâmicos para diálogos, você consegue adicionar novas localizações ao jogo seguindo apenas três passos simples sem precisar modificar o core JavaScript ou realizar hacks no CSS.

---

## Passo 1: Registre o Local (JavaScript)

Todo local que o jogador pode visitar fica definido no arquivo principal de dados. 
1. Abra o arquivo `src/data/locations.js`.
2. Adicione uma nova chave ao objeto `LOCATIONS`. A chave deve ser única, por exemplo: `cafeteria`.

```javascript
  cafeteria: {
    name: 'Refeitório Mágico',
    icon: '🥧',
    description: 'Onde aprendizes se reúnem para saborear pratos encantados e fofocar.',
    bgClass: 'bg-cafeteria', // Classe CSS para renderizar o nodo no mapa (Passo 2)
    mapPos: { x: 30, y: 70 }, // Posição X e Y na tela de navegação (%)
    activity: null, // Se há algum minigame aqui, referencie aqui (como tem na library)
  },
```

## Passo 2: Adicione o Fundo Visível nos Diálogos (Arte 2D)

Quando um Diálogo ou Evento de Personagem (Visual Novel) ocorrer nesse local, o jogo buscará automaticamente a arte 2D correspondente seguindo o nome da sua chave exata descrita no passo anterior (`cafeteria`).

1. Consiga ou gere uma imagem de proporção preferencialmente retangular/paisagem.
2. Nomeie-a exatamente como a chave que você deu no Passo 1 (ex: `cafeteria.png`).
3. Mova esse arquivo para a pasta `assets/bg/`.

> **Nota:** Não é necessário inserir código. O sistema em `map.js` lerá a imagem dinamicamente em runtime através de CSS Variables! Se a imagem for `1024x1024` ou HD `1920x1080`, ela ganhará um *crop fit* ("background-size: cover") de forma automática.

## Passo 3: Adicione a Estilização Abstrata do Mapa (CSS)

A tela principal do Mapa e Navegação (Map Nodes) não usa as artes 2D completas, e sim Fundos CSS procedurais e gradientes para dar a atmosfera ao "Modo Estratégico".

1. Abra o arquivo `css/backgrounds.css`.
2. Adicione a classe abstrata de visualização usando a mesma que você declarou em `bgClass` (ex: `.bg-cafeteria`).

```css
.bg-cafeteria {
  background:
    radial-gradient(ellipse at 50% 30%, rgba(251,191,36,0.1) 0%, transparent 40%),
    linear-gradient(180deg, #100812 0%, #1a0d17 60%, #05020a 100%);
}
```

E pronto! Assim que você salvar esses arquivos e atualizar a janela (lembre-se do `Ctrl + F5` para limpar cache de mapa e CSS), seu novo local aparecerá no Mapa, conectado as outras regiões (se existirem), e com a arte de fundo carregando automaticamente nas conversas.
