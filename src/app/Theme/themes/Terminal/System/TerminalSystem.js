import TerminalDark from "../Dark/TerminalDark";
import TerminalLight from "../Light/TerminalLight";
import { useSystemPrefColorScheme } from "../../../components/useSystemPrefColorScheme";

function TerminalSystem() {
  const systemColorScheme = useSystemPrefColorScheme();

  if (systemColorScheme === "dark") {
    return <TerminalDark />;
  } else {
    return <TerminalLight />;
  }
}

export default TerminalSystem;