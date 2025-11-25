import React, { useEffect, useRef, useState } from "react";
import { Formio } from "formiojs";
import "formiojs/dist/formio.full.min.css";

export default function ComponentSelector() {
  const previewRef = useRef<HTMLDivElement | null>(null);
  const [componentList, setComponentList] = useState<
    { label: string; type: string }[]
  >([]);
  const [selectedType, setSelectedType] = useState<string>("");

  // Load all builder components dynamically
  useEffect(() => {
    const components = Object.values((Formio as any).Components.components)
      .filter((c: any) => c.builderInfo)
      .map((c: any) => ({
        label: c.builderInfo.title,
        type: c.builderInfo.key, // ALWAYS correct lowercase key
      }));

    setComponentList(components);
  }, []);

  // Render selected component
  useEffect(() => {
    if (!selectedType || !previewRef.current) return;

    previewRef.current.innerHTML = "";

    const compClass = (Formio as any).Components.components[selectedType];

    if (!compClass) {
      console.warn("Component not found:", selectedType);
      return;
    }

    const instance = new compClass(
      {
        type: selectedType,
        key: selectedType,
        label: selectedType.toUpperCase(),
      },
      {
        readOnly: false,
      }
    );

    instance.mount(previewRef.current);

    return () => instance.destroy();
  }, [selectedType]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Select Component to Preview</h2>

      <select
        style={{ width: "300px", padding: "8px" }}
        onChange={(e) => setSelectedType(e.target.value)}
      >
        <option key="1" value="">
          -- Select Component --
        </option>
        {componentList.map((c: any) => (
          <option key={c.type} value={c.type}>
            {c.label}
          </option>
        ))}
      </select>

      <h3 style={{ marginTop: "20px" }}>Preview:</h3>
      <div
        ref={previewRef}
        style={{
          border: "1px solid black",
          padding: "20px",
          minHeight: "200px",
          background: "#fafafa",
        }}
      >
        Hellooooo
      </div>
    </div>
  );
}
