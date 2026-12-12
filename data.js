// Configuração do DeSanta Bounty. Editada pelo painel (/admin). Se editar à mão, mantenha o formato JSON.
window.DESANTA = {
  "livepix": "luisxl15",
  "kofi": "luisxl15",
  "github": "https://github.com/luisxl15",
  "youtube": "https://www.youtube.com/@desanta5413",
  "projetosAtivos": null,
  "inicio": "2026-12-12T00:00:00-03:00",
  "meta": 250,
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
      "tipo": {
        "pt": "Port Nativo • Código C++ Recompilado / Android ARM64",
        "en": "Native Port • Recompiled C++ Code / Android ARM64",
        "es": "Port Nativo • Código C++ Recompilado / Android ARM64"
      },
      "descricao": {
        "pt": "Reconstruído nativamente para Android ARM64. Controles táteis otimizados e 60 FPS cravados em qualquer dispositivo.",
        "en": "Natively rebuilt for Android ARM64. Optimized touch controls and a locked 60 FPS on any device.",
        "es": "Reconstruido de forma nativa para Android ARM64. Controles táctiles optimizados y 60 FPS estables en cualquier dispositivo."
      },
      "imagem": "assets/img/gow.jpg?v=mxkhn6er",
      "cor": "#2fcf73",
      "repo": "https://github.com/luisxl15/GOD-OF-WAR-HD-COLLECTION-ANDROID-PORT",
      "marcos": [
        {
          "texto": {
            "pt": "Engenharia reversa e compilação inicial",
            "en": "Reverse engineering and initial build",
            "es": "Ingeniería inversa y compilación inicial"
          },
          "feito": true
        },
        {
          "texto": {
            "pt": "Motor de renderização e áudio nativo",
            "en": "Rendering engine and native audio",
            "es": "Motor de renderizado y audio nativo"
          },
          "feito": true
        },
        {
          "texto": {
            "pt": "Lançamento público + Controles customizados",
            "en": "Public release + custom controls",
            "es": "Lanzamiento público + controles personalizados"
          },
          "feito": true
        }
      ]
    },
    {
      "id": "uncharted",
      "titulo": "Uncharted: Golden Abyss",
      "tag": "#GOLDENABYSS",
      "status": "jogavel",
      "tipo": {
        "pt": "Port Nativo • Engenharia Reversa / Android ARM64",
        "en": "Native Port • Reverse Engineering / Android ARM64",
        "es": "Port Nativo • Ingeniería Inversa / Android ARM64"
      },
      "descricao": {
        "pt": "Portabilidade nativa direta para Android ARM64 com mapeamento de toque intuitivo, giroscópio e performance estável.",
        "en": "Direct native port to Android ARM64 with intuitive touch mapping, gyroscope and stable performance.",
        "es": "Portabilidad nativa directa a Android ARM64 con mapeo táctil intuitivo, giroscopio y rendimiento estable."
      },
      "imagem": "assets/img/uncharted.jpg?v=mxkhn6er",
      "cor": "#22b5d6",
      "repo": "",
      "marcos": [
        {
          "texto": {
            "pt": "Engenharia reversa e renderização de assets",
            "en": "Reverse engineering and asset rendering",
            "es": "Ingeniería inversa y renderizado de assets"
          },
          "feito": true
        },
        {
          "texto": {
            "pt": "Controles na tela, toque e giroscópio",
            "en": "On-screen controls, touch and gyroscope",
            "es": "Controles en pantalla, táctil y giroscopio"
          },
          "feito": false
        },
        {
          "texto": {
            "pt": "Áudio, performance + APK público",
            "en": "Audio, performance + public APK",
            "es": "Audio, rendimiento + APK público"
          },
          "feito": false
        }
      ]
    },
    {
      "id": "nba",
      "titulo": "NBA Street Homecourt",
      "tag": "#HOMECOURT",
      "status": "andamento",
      "tipo": {
        "pt": "Port Nativo • Recompilação de Código / Android ARM64",
        "en": "Native Port • Code Recompilation / Android ARM64",
        "es": "Port Nativo • Recompilación de Código / Android ARM64"
      },
      "descricao": {
        "pt": "Reconstrução nativa do código para Android ARM64, mapeamento tátil completo de basquete de rua e áudio estéreo.",
        "en": "Native code rebuild for Android ARM64, full touch mapping for street basketball and stereo audio.",
        "es": "Reconstrucción nativa del código para Android ARM64, mapeo táctil completo de baloncesto callejero y audio estéreo."
      },
      "imagem": "assets/img/nba.jpg",
      "cor": "#4d78f0",
      "repo": "",
      "marcos": [
        {
          "texto": {
            "pt": "Análise de binários e compilação inicial",
            "en": "Binary analysis and initial build",
            "es": "Análisis de binarios y compilación inicial"
          },
          "feito": true
        },
        {
          "texto": {
            "pt": "Controles na tela e lógica de gameplay",
            "en": "On-screen controls and gameplay logic",
            "es": "Controles en pantalla y lógica de juego"
          },
          "feito": false
        },
        {
          "texto": {
            "pt": "Áudio, texturas otimizadas + instalador APK",
            "en": "Audio, optimized textures + APK installer",
            "es": "Audio, texturas optimizadas + instalador APK"
          },
          "feito": false
        }
      ]
    },
    {
      "id": "sfxt",
      "titulo": "Street Fighter X Tekken",
      "tag": "#SFXT",
      "status": "completo",
      "tipo": {
        "pt": "Port Nativo • Recompilação do PS Vita / Android ARM64",
        "en": "Native Port • PS Vita Recompilation / Android ARM64",
        "es": "Port Nativo • Recompilación de PS Vita / Android ARM64"
      },
      "descricao": {
        "pt": "Recompilado nativamente para Android ARM64. Vulkan, controles táteis, drivers por GPU e pack de texturas HD.",
        "en": "Natively recompiled for Android ARM64. Vulkan, touch controls, per-GPU drivers and an HD texture pack.",
        "es": "Recompilado de forma nativa para Android ARM64. Vulkan, controles táctiles, drivers por GPU y pack de texturas HD."
      },
      "imagem": "assets/img/sfxt.jpg?v=mxkhn6er",
      "cor": "#f07a3a",
      "repo": "https://github.com/luisxl15/STREET-FIGHTER-X-TEKKEN-ANDROID-PORT",
      "marcos": [
        {
          "texto": {
            "pt": "Recompilação e jogo rodando no Android",
            "en": "Recompilation and game running on Android",
            "es": "Recompilación y juego funcionando en Android"
          },
          "feito": true
        },
        {
          "texto": {
            "pt": "Vulkan, controles na tela e drivers por GPU",
            "en": "Vulkan, on-screen controls and per-GPU drivers",
            "es": "Vulkan, controles en pantalla y drivers por GPU"
          },
          "feito": true
        },
        {
          "texto": {
            "pt": "Lançamento público + pack HD e modo online",
            "en": "Public release + HD pack and online mode",
            "es": "Lanzamiento público + pack HD y modo online"
          },
          "feito": true
        }
      ]
    }
  ]
};
