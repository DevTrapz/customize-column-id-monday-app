import { useState, useEffect } from "react";
import "./App.css";
import mondaySdk from "monday-sdk-js";
import Form from "./views/Form";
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
    <>
      {context && (
        <ThemeProvider
          themeConfig={context.themeConfig}
          systemTheme={context.theme}
        >
          <Form boardId={context.boardId} />
        </ThemeProvider>
      )}
    </>
  );
};

export default App;
