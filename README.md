# Decision Architecture Map — spoofed LANL model

**Live site:** https://lanl-decision-architecture.vercel.app

An interactive map of how institutional decisions move through boards, councils and leaders at a federally funded research and development center (FFRDC).

> **Disclaimer:** This is a portfolio representation of work by Dallin Christensen. The original tool was built during an internship on confidential data. This version uses a **synthetic dataset**. Only the high-level directorate layout follows Los Alamos National Laboratory's public org chart. All boards below the contractor board, and all charters, decision rights, thresholds, cycle times and person names, are invented. Nothing here reflects LANL's actual governance.

## Pages
| Page | What it does |
|---|---|
| `index.html` | Overview: KPIs, governance stack, org chart, board × decision-type heatmap, how-to-read guide |
| `boards.html` | Tiered board network. Filter by decision type, or trace one decision and play its route step by step |
| `decisions.html` | Filterable card catalog. Each card opens a drawer with its route, boards and RACI leaders |
| `leaders.html` | Leader roster. Each leader has a connection map (leader → boards → decisions) and decision cards |

Deep links work across pages: `boards.html#flow=D09`, `boards.html#cat=safety`, `boards.html#NSRB`, `decisions.html#D05`, `leaders.html#DDW`.

## Editing the data
Everything comes from `data.js`: `boards`, `leaders`, `decisions` (each with an ordered `path` and a `raci` map), `categories`, `imperatives`. Edit that file and every view updates.

## Stack
Plain HTML/CSS/JS. No build step. Deploys as a static site on Vercel (framework preset: **Other**, no build command, output directory: root).
