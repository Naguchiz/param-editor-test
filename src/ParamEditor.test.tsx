import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  ParamEditor,
  type ParamEditorRef,
  type Model,
  type Param,
} from "./ParamEditor";

function makeFixture() {
  const params: Param[] = [
    { id: 1, name: "Назначение", type: "string" },
    { id: 2, name: "Длина", type: "string" },
    { id: 3, name: "Материал", type: "string" },
  ];

  const model: Model = {
    paramValues: [
      { paramId: 1, value: "повседневное" },
      { paramId: 2, value: "макси" },
      // 3 отсутствует специально
    ],
    colors: [{ hex: "#fff" }],
  };

  return { params, model };
}

test("отображение полей по params", () => {
  const { params, model } = makeFixture();
  render(<ParamEditor params={params} model={model} />);

  for (const p of params) {
    expect(screen.getByLabelText(p.name)).toBeInTheDocument();
  }
});

test("корректная инициализация из model.paramValues", () => {
  const { params, model } = makeFixture();
  render(<ParamEditor params={params} model={model} />);

  expect(screen.getByLabelText("Назначение")).toHaveValue("повседневное");
  expect(screen.getByLabelText("Длина")).toHaveValue("макси");
  expect(screen.getByLabelText("Материал")).toHaveValue("");
});

test("getModel() корректен после изменений", async () => {
  const user = userEvent.setup();
  const { params, model } = makeFixture();

  const ref = React.createRef<ParamEditorRef>();
  render(<ParamEditor ref={ref} params={params} model={model} />);

  const purpose = screen.getByLabelText("Назначение");
  await user.clear(purpose);
  await user.type(purpose, "спортивное");

  const material = screen.getByLabelText("Материал");
  await user.type(material, "хлопок");

  const next = ref.current!.getModel();

  expect(next.colors).toEqual(model.colors);
  expect(next.paramValues).toEqual([
    { paramId: 1, value: "спортивное" },
    { paramId: 2, value: "макси" },
    { paramId: 3, value: "хлопок" },
  ]);
});
