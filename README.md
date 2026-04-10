# Uzume Academy

Projeto web estático de uma academia de magia em estilo visual novel/dating sim.

## Rodando localmente

```bash
python3 server.py
```

Depois abra `http://127.0.0.1:7778`.

## Cheat Codes

### 🔧 Debug Console (Painel de Cheats)

Acessível pelo **Dormitório → Armário → Invocar um Deus Antigo**, digitando um dos comandos de ativação (`debug`, `rosebud` ou `iddqd`).

O painel permite editar diretamente os valores do jogo:

| Campo | Descrição | Limites |
|-------|-----------|---------|
| ⭐ Stars | Estrelas coletadas | min: 0 |
| ♥ Afinidade | Nível de afinidade com Uzume | 0–10 |
| 📅 Dia | Dia atual no jogo | min: 1 |
| 🕐 Período | Período do dia (0=Manhã, 1=Tarde, 2=Noite, 3=Madrugada, 4=Fim) | 0–4 |
| ⚡ Ações | Ações restantes no período | min: 0 |
| 🧘 Foco | Skill de foco | min: 0 |
| ✨ Magia | Skill de magia | min: 0 |
| 🌱 Herbalismo | Skill de herbalismo | min: 0 |
| 📖 Leitura | Skill de leitura | min: 0 |

Também há o botão **🔄 Resetar Eventos** que limpa todos os eventos completados.

---

### ⛧ Terminal Arcano (Ritual)

Acessível pelo **Dormitório → Armário → Invocar um Deus Antigo**. Digite os comandos no terminal e pressione ENTER.

| Comando | Efeito |
|---------|--------|
| `iä! iä!` | +10 ⭐ estrelas |
| `cthulhu fhtagn` | +5 em todas as skills (Foco, Magia, Herbalismo, Leitura) |
| `debug` | Abre o Debug Console |
| `rosebud` | Abre o Debug Console (referência a The Sims) |
| `iddqd` | Abre o Debug Console (referência a DOOM) |
| *(vazio)* | Mensagem atmosférica lovecraftiana |
| *(qualquer outro texto)* | O vazio ecoa sua mensagem |

## Deploy

O deploy para GitHub Pages é feito por GitHub Actions via `.github/workflows/deploy-pages.yml`.
