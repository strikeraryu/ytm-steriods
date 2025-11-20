import { useEffect } from "react";
import { useStore } from "/src/app/store";
import { menubar } from "../../../selectors";
import { scrollbars } from "../../../css/core/scrollbars";
import { playerbar_progressbar } from "../../../css/core/playerbar_progressbar";
import { backgrounds } from "../../../css/core/backgrounds";
import { song_image } from "../../../css/extra/song_image";
import { misc_style_improvements } from "../../../css/extra/misc_style_improvements";
import { icons_buttons } from "../../../css/core/icons_buttons";

function TerminalDark() {
  const playerUiState = useStore((state) => state.player.playerUiState);

  useEffect(() => {
    // Terminal-style colors: pure black background with green/cyan accents
    if (playerUiState === "PLAYER_PAGE_OPEN") {
      menubar.content = "#000000"; // Pure black for true terminal feel
    } else {
      menubar.content = "#000000";
    }
  }, [playerUiState]);

  return (
    <style id="TerminalDark">
      {/*css*/ `
        /* Import base styles */
        ${backgrounds}
        ${scrollbars}
        ${playerbar_progressbar}
        ${song_image}
        ${misc_style_improvements}
        ${icons_buttons}
        
        /* Terminal Theme - Clean & Minimalist */
        :root {
          /* Terminal color scheme - Darker/Black */
          --ts-terminal-bg: #000000;
          --ts-terminal-bg-light: #0a0a0a;
          --ts-terminal-bg-lighter: #111111;
          --ts-terminal-green: #39ff14;
          --ts-terminal-cyan: #00ffff;
          --ts-terminal-white: #f0f6fc;
          --ts-terminal-gray: #8b949e;
          --ts-terminal-dark-gray: #30363d;
          --ts-terminal-accent: #58a6ff;
          
          /* Base colors using terminal palette */
          --ts-base-00-color: var(--ts-terminal-bg);
          --ts-base-10-color: var(--ts-terminal-bg-light);
          --ts-base-20-color: var(--ts-terminal-bg-lighter);
          --ts-base-30-color: var(--ts-terminal-dark-gray);
          --ts-base-50-color: var(--ts-terminal-gray);
          --ts-base-70-color: var(--ts-terminal-white);
          --ts-base-100-color: var(--ts-terminal-white);
          
          /* Theme-specific colors */
          --ts-navbar-color: var(--ts-terminal-bg);
          --ts-playerpage-color: var(--ts-terminal-bg-light);
          --ts-playerpageavtoggle-color: var(--ts-terminal-bg-lighter);
          --ts-playerbar-color: var(--ts-terminal-bg-light);
          --ts-body-color: var(--ts-terminal-bg);
          --ts-body-alpha-gradient-color: rgba(0, 0, 0, 0.95);
          
          /* Text colors */
          --ts-primary-text-color: var(--ts-terminal-white);
          --ts-secondary-text-color: var(--ts-terminal-gray);
          --ts-primary-icon-color: var(--ts-terminal-white);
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
        
        /* Clean up UI elements */
        
        /* Hide unnecessary elements for cleaner look */
        ytmusic-guide-entry-renderer[guide-entry-type="FEmusic_history"] {
          display: none !important;
        }
        
        /* Clean sidebar */
        tp-yt-app-drawer {
          background: var(--ts-terminal-bg) !important;
          border-right: 1px solid var(--ts-terminal-dark-gray) !important;
        }
        
        /* Clean top bar */
        ytmusic-nav-bar {
          background: var(--ts-terminal-bg) !important;
          border-bottom: 1px solid var(--ts-terminal-dark-gray) !important;
        }
        
        /* Clean player bar */
        ytmusic-player-bar {
          background: var(--ts-terminal-bg-light) !important;
          border-top: 1px solid var(--ts-terminal-dark-gray) !important;
        }
        
        /* Terminal-style progress bar */
        .progress-bar {
          background: var(--ts-terminal-dark-gray) !important;
        }
        
        .progress-bar .progress-bar-played {
          background: var(--ts-terminal-green) !important;
        }
        
        /* Terminal-style buttons */
        .yt-spec-button-shape-next--filled {
          background: var(--ts-terminal-green) !important;
          color: var(--ts-terminal-bg) !important;
          border: 1px solid var(--ts-terminal-green) !important;
        }
        
        .yt-spec-button-shape-next--outline {
          border: 1px solid var(--ts-terminal-green) !important;
          color: var(--ts-terminal-green) !important;
        }
        
        /* Terminal-style hover effects */
        .yt-spec-button-shape-next--filled:hover {
          background: var(--ts-terminal-cyan) !important;
          border-color: var(--ts-terminal-cyan) !important;
        }
        
        .yt-spec-button-shape-next--outline:hover {
          background: var(--ts-terminal-green) !important;
          color: var(--ts-terminal-bg) !important;
        }
        
        /* Clean scrollbars with terminal style */
        ::-webkit-scrollbar {
          width: 8px;
          background: var(--ts-terminal-bg);
        }
        
        ::-webkit-scrollbar-thumb {
          background: var(--ts-terminal-dark-gray);
          border-radius: 0;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: var(--ts-terminal-gray);
        }
        
        /* Terminal-style selection */
        ::selection {
          background: var(--ts-terminal-green);
          color: var(--ts-terminal-bg);
        }
        
        /* Clean up cards and containers */
        ytmusic-responsive-list-item-renderer,
        ytmusic-two-column-browse-results-renderer,
        ytmusic-section-list-renderer {
          background: transparent !important;
        }
        
        /* Force black backgrounds for all main containers */
        ytmusic-app,
        ytmusic-app-layout,
        #main-panel,
        #contents,
        ytmusic-browse-response,
        ytmusic-section-list-renderer {
          background: var(--ts-terminal-bg) !important;
        }
        
        /* Ensure body and html are black */
        body,
        html {
          background: var(--ts-terminal-bg) !important;
        }
        
        /* Terminal-style focus indicators */
        *:focus {
          outline: 2px solid var(--ts-terminal-green) !important;
          outline-offset: 2px !important;
        }
        
        /* Clean up album art borders */
        .ytmusic-player-bar .image,
        .ytmusic-responsive-list-item-renderer .image {
          border: 1px solid var(--ts-terminal-dark-gray) !important;
        }
        
        /* Terminal-style like button */
        .like.ytmusic-like-button-renderer[like-status="LIKE"] {
          color: var(--ts-terminal-green) !important;
        }
        
        /* Clean volume slider */
        .volume-slider.ytmusic-player-bar {
          --paper-slider-active-color: var(--ts-terminal-green);
          --paper-slider-knob-color: var(--ts-terminal-green);
        }
        
        /* Terminal prompt-style elements */
        .ytmusic-search-box {
          background: var(--ts-terminal-bg-light) !important;
          border: 1px solid var(--ts-terminal-dark-gray) !important;
          color: var(--ts-terminal-white) !important;
        }
        
        .ytmusic-search-box::placeholder {
          color: var(--ts-terminal-gray) !important;
        }
        
        /* Add terminal cursor effect to active elements */
        @keyframes terminal-blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        
        .ytmusic-player-bar .middle-controls .play-pause-button::after {
          content: '';
          display: inline-block;
          width: 2px;
          height: 20px;
          background: var(--ts-terminal-green);
          margin-left: 4px;
          animation: terminal-blink 1s infinite;
        }
      `}

      {(playerUiState === "PLAYER_PAGE_OPEN" || playerUiState === "FULLSCREEN") &&
        /* css */ ` 
        :root  {
          --ts-navbar-color: var(--ts-terminal-bg-light);
          --ts-sidebar-color: var(--ts-terminal-bg-light);
          --ts-playerbar-color: var(--ts-terminal-bg-light);
        }
        
        /* Full-screen player terminal aesthetics */
        ytmusic-player-page {
          background: var(--ts-terminal-bg) !important;
        }
        
        .player-page-header {
          background: var(--ts-terminal-bg-light) !important;
          border-bottom: 1px solid var(--ts-terminal-dark-gray) !important;
        }
        
        /* ============================================ */
        /* FORCE PLAYER BAR TO ALWAYS SHOW IN FULLSCREEN */
        /* ============================================ */
        
        /* Always show player bar in fullscreen mode */
        ytmusic-app-layout[player-fullscreened] > [slot=player-bar] {
          opacity: 1 !important;
          visibility: visible !important;
          transform: translateY(0) !important;
          transition: all 0.3s ease !important;
          background: var(--ts-terminal-bg-light) !important;
          border-top: 1px solid var(--ts-terminal-dark-gray) !important;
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
        
        /* Terminal-style fullscreen player bar */
        ytmusic-app-layout[player-fullscreened] ytmusic-player-bar {
          background: var(--ts-terminal-bg-light) !important;
          border-top: 2px solid var(--ts-terminal-green) !important;
          box-shadow: 0 -4px 20px rgba(57, 255, 20, 0.1) !important;
        }
        
        /* Terminal-style fullscreen controls */
        ytmusic-app-layout[player-fullscreened] .middle-controls-buttons {
          background: transparent !important;
        }
        
        /* Make sure play/pause and other controls are visible */
        ytmusic-app-layout[player-fullscreened] .middle-controls-buttons tp-yt-paper-icon-button {
          color: var(--ts-terminal-white) !important;
          background: var(--ts-terminal-bg-lighter) !important;
          border: 1px solid var(--ts-terminal-dark-gray) !important;
          border-radius: 50% !important;
          margin: 0 4px !important;
        }
        
        ytmusic-app-layout[player-fullscreened] .middle-controls-buttons tp-yt-paper-icon-button:hover {
          background: var(--ts-terminal-green) !important;
          color: var(--ts-terminal-bg) !important;
          border-color: var(--ts-terminal-green) !important;
        }
        
        /* Terminal-style progress bar in fullscreen */
        ytmusic-app-layout[player-fullscreened] .progress-bar {
          background: var(--ts-terminal-dark-gray) !important;
          height: 4px !important;
        }
        
        ytmusic-app-layout[player-fullscreened] .progress-bar .progress-bar-played {
          background: var(--ts-terminal-green) !important;
          box-shadow: 0 0 8px rgba(57, 255, 20, 0.5) !important;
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

export default TerminalDark;