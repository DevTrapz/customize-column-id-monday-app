import { useState, useEffect } from "react";
import "./App.css";
import mondaySdk from "monday-sdk-js";
import ColumnSetting from "./components/ColumnSetting";
import { ThemeProvider } from "@vibe/core";
const monday = mondaySdk();

const App = () => {
  const [context, setContext] = useState();
  useEffect(() => {
    try {
      monday.listen("context", (res) => {
        setContext(res.data);
      });
    } catch (err) {
      throw new Error(err);
    }
  }, []);

  return (
    <ThemeProvider
      themeConfig={context && context.themeConfig}
      systemTheme={context && context.theme}
    >
      <ColumnSetting> </ColumnSetting>
    </ThemeProvider>
  );
};

export default App;
