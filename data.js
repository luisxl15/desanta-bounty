// Configuração do DeSanta Bounty. Editada pelo painel (/admin). Se editar à mão, mantenha o formato JSON.
window.DESANTA = {
  "livepix": "luisxl15",
  "kofi": "SEU_USUARIO_KOFI",
  "github": "https://github.com/luisxl15",
  "botaoKofi": false,
  "projetosAtivos": null,
  "inicio": "2026-12-12T00:00:00-03:00",
  "cambio": {
    "USD": 5.4,
    "EUR": 5.9,
    "GBP": 6.9
  },
  "projetos": [
    {
      "id": "gow",
      "titulo": "God of War I & II",
      "tag": "#GOW12",
      "status": "completo",
      "tipo": "Port Nativo • Código C++ Recompilado / Android ARM64",
      "descricao": "Reconstruído nativamente para Android ARM64. Controles táteis otimizados e 60 FPS cravados em qualquer dispositivo.",
      "imagem": "assets/img/gow.jpg?v=mxkhn6er",
      "cor": "#2fcf73",
      "meta": 300,
      "repo": "https://github.com/luisxl15/GOD-OF-WAR-HD-COLLECTION-ANDROID-PORT",
      "marcos": [
        [
          100,
          "Engenharia reversa e compilação inicial"
        ],
        [
          200,
          "Motor de renderização e áudio nativo"
        ],
        [
          300,
          "Lançamento público + Controles customizados"
        ]
      ]
    },
    {
      "id": "uncharted",
      "titulo": "Uncharted: Golden Abyss",
      "tag": "#GOLDENABYSS",
      "status": "jogavel",
      "tipo": "Port Nativo • Engenharia Reversa / Android ARM64",
      "descricao": "Portabilidade nativa direta para Android ARM64 com mapeamento de toque intuitivo, giroscópio e performance estável.",
      "imagem": "assets/img/uncharted.jpg?v=mxkhn6er",
      "cor": "#22b5d6",
      "meta": 300,
      "repo": "",
      "marcos": [
        [
          100,
          "Engenharia reversa e renderização de assets"
        ],
        [
          200,
          "Controles na tela, toque e giroscópio"
        ],
        [
          300,
          "Áudio, performance + APK público"
        ]
      ]
    },
    {
      "id": "nba",
      "titulo": "NBA Street Homecourt",
      "tag": "#HOMECOURT",
      "status": "andamento",
      "tipo": "Port Nativo • Recompilação de Código / Android ARM64",
      "descricao": "Reconstrução nativa do código para Android ARM64, mapeamento tátil completo de basquete de rua e áudio estéreo.",
      "imagem": "assets/img/nba.jpg",
      "cor": "#4d78f0",
      "meta": 250,
      "repo": "",
      "marcos": [
        [
          80,
          "Análise de binários e compilação inicial"
        ],
        [
          160,
          "Controles na tela e lógica de gameplay"
        ],
        [
          250,
          "Áudio, texturas otimizadas + instalador APK"
        ]
      ]
    },
    {
      "id": "sfxt",
      "titulo": "Street Fighter X Tekken",
      "tag": "#SFXT",
      "status": "completo",
      "tipo": "Port Nativo • Recompilação do PS Vita / Android ARM64",
      "descricao": "Recompilado nativamente para Android ARM64. Vulkan, controles táteis, drivers por GPU e pack de texturas HD.",
      "imagem": "assets/img/sfxt.jpg?v=mxkhn6er",
      "cor": "#f07a3a",
      "meta": 300,
      "repo": "https://github.com/luisxl15/STREET-FIGHTER-X-TEKKEN-ANDROID-PORT",
      "marcos": [
        [
          100,
          "Recompilação e jogo rodando no Android"
        ],
        [
          200,
          "Vulkan, controles na tela e drivers por GPU"
        ],
        [
          300,
          "Lançamento público + pack HD e modo online"
        ]
      ]
    }
  ]
};
