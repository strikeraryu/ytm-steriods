import { css } from "@emotion/react";
import { useStore } from "/src/app/store";
import { useLightAppearance } from "../../components/useLightAppearance";
import { IoMoon, IoSunny } from "react-icons/io5";
import { MdComputer } from "react-icons/md";
import useLocalization from "../../../Extension/Localization/useLocalization";

export function TerminalSettings() {
  const terminalThemePrefs = useStore((state) => state.theme.prefs["terminal-theme-id"]);
  const setSingleThemePrefs = useStore((state) => state.theme.setSingleThemePrefs);
  const getMessage = useLocalization();
  const isLightAppearance = useLightAppearance();

  function handleDarkLightChange(value) {
    setSingleThemePrefs("terminal-theme-id", {
      ...terminalThemePrefs,
      appearance: value,
    });
  }

  return (
    <div>
      <div
        css={css`
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        `}
      >
        <span
          css={css`
            font-size: 12px;
            color: var(--ts-secondary-text-color);
            font-family: 'SF Mono', 'Monaco', monospace;
          `}
        >
          {getMessage("appearance")}
        </span>
        <div
          css={css`
            display: flex;
            gap: 4px;
          `}
        >
          <button
            css={css`
              background: ${terminalThemePrefs?.appearance === "dark" ? "var(--ts-terminal-green)" : "transparent"};
              color: ${terminalThemePrefs?.appearance === "dark" ? "var(--ts-terminal-bg)" : "var(--ts-terminal-green)"};
              border: 1px solid var(--ts-terminal-green);
              border-radius: 4px;
              padding: 4px 8px;
              font-size: 12px;
              cursor: pointer;
              font-family: 'SF Mono', 'Monaco', monospace;
              
              &:hover {
                background: var(--ts-terminal-green);
                color: var(--ts-terminal-bg);
              }
            `}
            onClick={() => handleDarkLightChange("dark")}
          >
            <IoMoon size={14} />
          </button>
          <button
            css={css`
              background: ${terminalThemePrefs?.appearance === "light" ? "var(--ts-terminal-green)" : "transparent"};
              color: ${terminalThemePrefs?.appearance === "light" ? "var(--ts-terminal-bg)" : "var(--ts-terminal-green)"};
              border: 1px solid var(--ts-terminal-green);
              border-radius: 4px;
              padding: 4px 8px;
              font-size: 12px;
              cursor: pointer;
              font-family: 'SF Mono', 'Monaco', monospace;
              
              &:hover {
                background: var(--ts-terminal-green);
                color: var(--ts-terminal-bg);
              }
            `}
            onClick={() => handleDarkLightChange("light")}
          >
            <IoSunny size={14} />
          </button>
          <button
            css={css`
              background: ${terminalThemePrefs?.appearance === "system" ? "var(--ts-terminal-green)" : "transparent"};
              color: ${terminalThemePrefs?.appearance === "system" ? "var(--ts-terminal-bg)" : "var(--ts-terminal-green)"};
              border: 1px solid var(--ts-terminal-green);
              border-radius: 4px;
              padding: 4px 8px;
              font-size: 12px;
              cursor: pointer;
              font-family: 'SF Mono', 'Monaco', monospace;
              
              &:hover {
                background: var(--ts-terminal-green);
                color: var(--ts-terminal-bg);
              }
            `}
            onClick={() => handleDarkLightChange("system")}
          >
            <MdComputer size={14} />
          </button>
        </div>
      </div>
      
      <div
        css={css`
          font-size: 11px;
          color: var(--ts-terminal-gray);
          font-family: 'SF Mono', 'Monaco', monospace;
          margin-top: 8px;
          padding: 8px;
          background: var(--ts-terminal-bg-light);
          border: 1px solid var(--ts-terminal-dark-gray);
          border-radius: 4px;
        `}
      >
        <div>$ ytm-steriods --theme terminal</div>
        <div>✓ Clean UI activated</div>
        <div>✓ Monospace fonts loaded</div>
        <div>✓ Terminal aesthetics applied</div>
      </div>
    </div>
  );
}