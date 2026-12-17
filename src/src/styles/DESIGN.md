# Portfolio Design System (VoiceBox Adaptado)

Estética editorial: alto contraste, tipografia forte, flat, bordas grossas, zero raio.
Adaptação do sistema VoiceBox com a paleta oficial do portfólio.

## Colors (PALETA OFICIAL — SUBSTITUI O VOICEBOX)

### Brand / Surface
| Token                  | Hex       | Role                                  |
|------------------------|-----------|---------------------------------------|
| Fundo claro (lbg)      | `#e3e3ef` | Background claro principal            |
| Fundo escuro (dbg)     | `#323554` | Navbar, header, seções escuras        |
| Texto sobre lbg        | `#818086` | Texto secundário/body no fundo claro  |
| Texto sobre dbg        | `#fafef6` | Texto sobre fundo escuro              |
| Destaque (accent)      | `#be3afe` | Accent único (links ativos, CTA, hover)|
| Texto dentro do accent | `#ffb2ff` | Texto sobre elementos de destaque     |

**Regra crítica do VoiceBox mantida:** o accent (`#be3afe`) é bisturi, não pincel.
Use em **no máximo um elemento por viewport** — não pinte tudo de roxo.

### Border
| Token          | Valor sugerido |
|----------------|----------------|
| Border subtle  | `#818086` (alpha 0.35) |
| Border medium  | `#818086` |
| Border strong  | `#323554` (no fundo claro) / `#fafef6` (no fundo escuro) |

### Semânticas (mantidas do VoiceBox, uso raro)
| Token   | Hex       |
|---------|-----------|
| Success | `#16A34A` |
| Warning | `#CA8A04` |
| Error   | `#be3afe` (ou `#EF4444` se precisar de contraste semântico) |

## Typography (mantido do VoiceBox)
- Display/Headings: Archivo Black, Impact, 'Arial Black', sans-serif
- UI/Body: Work Sans, -apple-system, 'Segoe UI', Helvetica, sans-serif
- Mono: Space Mono, 'Courier New', Consolas, monospace

Escala (mantida):
- Display 56px / Headline 38px / Subhead 24px — Archivo Black
- Body Large 20px / Body 16px / Body Small 14px — Work Sans
- Caption 12px / Overline 11px uppercase ls 0.12em — Work Sans

## Spacing (mantido)
Base 8px. Escala: 4, 8, 16, 24, 32, 48, 64, 96.
Section spacing: mobile 48 / tablet 64 / desktop 96.

## Border Radius (mantido)
**0px em tudo.** Exceção: avatares (9999px). Nunca usar cantos arredondados em
botões, cards, inputs, navbar ou chips.

## Shadows (mantido)
**Tudo flat.** Shadow: `none` em todos os níveis. Hierarquia vem de borda, peso
e contraste de cor — nunca de elevação.

**Focus ring:** `0 0 0 2px #e3e3ef, 0 0 0 4px #323554` (equivalente ao focus do
VoiceBox, adaptado à paleta).
**Accent underline (ativo/hover):** border-bottom 3px solid `#be3afe`.

## Components — Navbar (alvo desta tarefa)

- Background: `#323554` (fundo-escuro)
- Texto padrão: `#fafef6` (texto sobre dbg)
- Altura: 64px desktop; padding lateral 24px
- Posição: fixed top, z-index 1000
- Border-bottom: 2px solid `#fafef6` (ou `#be3afe` fino) — escolha uma e mantenha
- Links: Work Sans 14px, weight 700, uppercase, letter-spacing 0.06em
- Hover/focus link: cor `#be3afe` + underline 3px `#be3afe`
- Link ativo: cor `#be3afe`
- CTA (ex.: Contato) como botão primário:
  - Background `#be3afe`, texto `#ffb2ff`
  - Border 2px solid `#be3afe`
  - Padding 10px 24px, radius 0
  - Hover: inverte para background `#ffb2ff`, texto `#be3afe` (ou escurece levemente)
- Mobile: botão hambúrguer com 3 barras `#fafef6`, 2px de espessura
- Menu mobile: dropdown fundo `#323554`, border 2px `#fafef6`, links empilhados

## Do's and Don'ts (adaptado)

1. Do: tipografia forte, uppercase em labels, bordas 2px em interativos.
2. Don't: usar `#be3afe` em mais de um elemento por viewport.
3. Don't: arredondar cantos ou aplicar sombras.
4. Do: manter contraste `#323554` ↔ `#fafef6` em blocos escuros.
5. Do: usar `#e3e3ef` como fundo claro e `#818086` para texto secundário.
6. Don't: usar as cores antigas do VoiceBox (`#0A0A0A`, `#FAFAFA`, `#EF4444`)
   — foram substituídas pela paleta acima.
7. Do: focar em legibilidade; navbar deve funcionar em dark (`#323554`) sem
   competir com o hero.
