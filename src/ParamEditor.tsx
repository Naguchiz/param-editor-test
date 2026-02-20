import React from "react";
import "./ParamEditor.css";

export interface Param {
  id: number;
  name: string;
  type: "string";
}

export interface ParamValue {
  paramId: number;
  value: string;
}

export interface Color {
  [key: string]: unknown;
}

export interface Model {
  paramValues: ParamValue[];
  colors: Color[];
}

export interface Props {
  params: Param[];
  model: Model;
}

export type ParamEditorRef = {
  getModel: () => Model;
};

type ParamValueMap = Record<number, string>;

type ParamRendererProps = {
  param: Param;
  value: string;
  onChange: (next: string) => void;
};
type ParamRenderer = React.FC<ParamRendererProps>;

const StringParamRenderer: ParamRenderer = ({ param, value, onChange }) => {
  return (
    <label className="param-field">
      <span className="param-label">{param.name}</span>
      <input
        className="param-input"
        aria-label={param.name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
};

const RENDERERS: Record<Param["type"], ParamRenderer> = {
  string: StringParamRenderer,
};

function buildInitialMap(params: Param[], model: Model): ParamValueMap {
  const fromModel = new Map<number, string>(
    model.paramValues.map((pv) => [pv.paramId, pv.value]),
  );

  const map: ParamValueMap = {};
  for (const p of params) {
    map[p.id] = fromModel.get(p.id) ?? "";
  }
  return map;
}

export const ParamEditor = React.forwardRef<ParamEditorRef, Props>(
  function ParamEditor({ params, model }, ref) {
    const [values, setValues] = React.useState<ParamValueMap>(() =>
      buildInitialMap(params, model),
    );

    React.useEffect(() => {
      setValues(buildInitialMap(params, model));
    }, [params, model]);

    const setValue = React.useCallback((paramId: number, next: string) => {
      setValues((prev) => ({ ...prev, [paramId]: next }));
    }, []);

    const getModel = React.useCallback((): Model => {
      const paramValues: ParamValue[] = params.map((p) => ({
        paramId: p.id,
        value: values[p.id] ?? "",
      }));

      return {
        ...model,
        paramValues,
      };
    }, [params, values, model]);

    React.useImperativeHandle(ref, () => ({ getModel }), [getModel]);

    return (
      <div className="param-editor">
        {params.map((p) => {
          const Renderer = RENDERERS[p.type];
          const value = values[p.id] ?? "";
          return (
            <div key={p.id}>
              <Renderer
                param={p}
                value={value}
                onChange={(next) => setValue(p.id, next)}
              />
            </div>
          );
        })}
      </div>
    );
  },
);

export default ParamEditor;
