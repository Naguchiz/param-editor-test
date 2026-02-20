import React from "react";
import {
  ParamEditor,
  type ParamEditorRef,
  type Model,
  type Param,
} from "./ParamEditor";
import "./App.css";

const params: Param[] = [
  { id: 1, name: "Назначение", type: "string" },
  { id: 2, name: "Длина", type: "string" },
  { id: 3, name: "Материал", type: "string" },
];

const model: Model = {
  paramValues: [
    { paramId: 1, value: "повседневное" },
    { paramId: 2, value: "макси" },
  ],
  colors: [],
};

export default function App() {
  const ref = React.useRef<ParamEditorRef>(null);

  return (
    <div className="app">
      <h1 className="app-title">Редактор параметров</h1>

      <ParamEditor ref={ref} params={params} model={model} />

      <button
        className="primary-button"
        onClick={() => {
          const next = ref.current?.getModel();
          console.log("getModel()", next);
          alert(JSON.stringify(next, null, 2));
        }}
      >
        getModel()
      </button>
    </div>
  );
}
