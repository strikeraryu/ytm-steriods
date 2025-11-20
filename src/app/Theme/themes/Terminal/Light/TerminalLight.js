import { useEffect } from "react";
import { useStore } from "/src/app/store";
import { menubar } from "../../../selectors";
import { scrollbars } from "../../../css/core/scrollbars";
import { playerbar_progressbar } from "../../../css/core/playerbar_progressbar";
import { backgrounds } from "../../../css/core/backgrounds";
import { song_image } from "../../../css/extra/song_image";
import { misc_style_improvements } from "../../../css/extra/misc_style_improvements";
import { icons_buttons } from "../../../css/core/icons_buttons";

function TerminalLight() {
  const playerUiState = useStore((state) => state.player.playerUiState);

  useEffect(() => {
    // Terminal-style light colors
    if (playerUiState === "PLAYER_PAGE_OPEN") {
      menubar.content = "#f6f8fa"; // GitHub light theme inspired
    } else {
      menubar.content = "#f6f8fa";
    }
  }, [playerUiState]);

  return (
    <style id="TerminalLight">
      {/*css*/ `
        /* Import base styles */
        ${backgrounds}
        ${scrollbars}
        ${playerbar_progressbar}
        ${song_image}
        ${misc_style_improvements}
        ${icons_buttons}
        
        /* Terminal Theme Light - Clean & Minimalist */
        :root {
          /* Terminal light color scheme */
          --ts-terminal-bg: #f6f8fa;
          --ts-terminal-bg-dark: #ffffff;
          --ts-terminal-bg-darker: #f0f0f0;
          --ts-terminal-green: #28a745;
          --ts-terminal-cyan: #17a2b8;
          --ts-terminal-black: #24292e;
          --ts-terminal-gray: #586069;
          --ts-terminal-light-gray: #e1e4e8;
          --ts-terminal-accent: #0366d6;
          
          /* Base colors using terminal palette */
          --ts-base-00-color: var(--ts-terminal-bg);
          --ts-base-10-color: var(--ts-terminal-bg-dark);
          --ts-base-20-color: var(--ts-terminal-bg-darker);
          --ts-base-30-color: var(--ts-terminal-light-gray);
          --ts-base-50-color: var(--ts-terminal-gray);
          --ts-base-70-color: var(--ts-terminal-black);
          --ts-base-100-color: var(--ts-terminal-black);
          
          /* Theme-specific colors */
          --ts-navbar-color: var(--ts-terminal-bg);
          --ts-playerpage-color: var(--ts-terminal-bg-dark);
          --ts-playerpageavtoggle-color: var(--ts-terminal-bg-darker);
          --ts-playerbar-color: var(--ts-terminal-bg-dark);
          --ts-body-color: var(--ts-terminal-bg);
          --ts-body-alpha-gradient-color: rgba(246, 248, 250, 0.9);
          
          /* Text colors */
          --ts-primary-text-color: var(--ts-terminal-black);
          --ts-secondary-text-color: var(--ts-terminal-gray);
          --ts-primary-icon-color: var(--ts-terminal-black);
          --ts-secondary-icon-color: var(--ts-terminal-gray);
          
          /* Accent colors */
          --ts-accent-color: var(--ts-terminal-green);
          --ts-highlight-color: var(--ts-terminal-cyan);
        }
        
        /* Terminal-inspired typography */
        * {
          font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Fira Code', 'Roboto Mono', monospace !important;
          letter-spacing: 0.5px;
        }
        
        /* Light theme specific styling */
        tp-yt-app-drawer {
          background: var(--ts-terminal-bg) !important;
          border-right: 1px solid var(--ts-terminal-light-gray) !important;
        }
        
        ytmusic-nav-bar {
          background: var(--ts-terminal-bg) !important;
          border-bottom: 1px solid var(--ts-terminal-light-gray) !important;
        }
        
        ytmusic-player-bar {
          background: var(--ts-terminal-bg-dark) !important;
          border-top: 1px solid var(--ts-terminal-light-gray) !important;
        }
        
        .progress-bar .progress-bar-played {
          background: var(--ts-terminal-green) !important;
        }
        
        .yt-spec-button-shape-next--filled {
          background: var(--ts-terminal-green) !important;
          color: var(--ts-terminal-bg) !important;
          border: 1px solid var(--ts-terminal-green) !important;
        }
        
        .yt-spec-button-shape-next--outline {
          border: 1px solid var(--ts-terminal-green) !important;
          color: var(--ts-terminal-green) !important;
        }
        
        /* ============================================ */
        /* FORCE PLAYER BAR TO ALWAYS SHOW IN FULLSCREEN - LIGHT */
        /* ============================================ */
        
        /* Always show player bar in fullscreen mode */
        ytmusic-app-layout[player-fullscreened] > [slot=player-bar] {
          opacity: 1 !important;
          visibility: visible !important;
          transform: translateY(0) !important;
          transition: all 0.3s ease !important;
          background: var(--ts-terminal-bg-dark) !important;
          border-top: 1px solid var(--ts-terminal-light-gray) !important;
        }
        
        /* Force fullscreen overlay to always be visible */
        ytmusic-app-layout[player-fullscreened] .fullscreen-overlay.ytmusic-app-layout {
          opacity: 1 !important;
          visibility: visible !important;
          pointer-events: auto !important;
        }
        
        /* Ensure controls are always visible regardless of show-fullscreen-controls attribute */
        ytmusic-app-layout[player-fullscreened] .fullscreen-overlay.ytmusic-app-layout,
        ytmusic-app-layout[player-fullscreened] > [slot=player-bar] {
          opacity: 1 !important;
          visibility: visible !important;
          transform: translateY(0) !important;
        }
        
        /* Terminal-style fullscreen player bar - Light */
        ytmusic-app-layout[player-fullscreened] ytmusic-player-bar {
          background: var(--ts-terminal-bg-dark) !important;
          border-top: 2px solid var(--ts-terminal-green) !important;
          box-shadow: 0 -4px 20px rgba(40, 167, 69, 0.1) !important;
        }
        
        /* Override any hiding animations */
        ytmusic-app-layout[player-fullscreened] * {
          animation-name: none !important;
        }
        
        /* Force visibility on mouse move */
        ytmusic-app-layout[player-fullscreened]:hover > [slot=player-bar],
        ytmusic-app-layout[player-fullscreened]:hover .fullscreen-overlay.ytmusic-app-layout {
          opacity: 1 !important;
          visibility: visible !important;
        }
      `}
    </style>
  );
}

export default TerminalLight;