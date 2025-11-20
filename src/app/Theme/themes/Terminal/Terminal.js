import TerminalDark from "./Dark/TerminalDark";
import TerminalLight from "./Light/TerminalLight";
import TerminalSystem from "./System/TerminalSystem";
import { useStore } from "/src/app/store";

function Terminal() {
  const appearance = useStore((state) => state.theme.prefs["terminal-theme-id"].appearance);

  function returnVariant() {
    switch (appearance) {
      case "dark":
        return <TerminalDark />;
      case "light":
        return <TerminalLight />;
      case "system":
        return <TerminalSystem />;
      default:
        return <TerminalDark />;
    }
  }

  return <div id="Terminal">{returnVariant()}</div>;
}

export default Terminal;