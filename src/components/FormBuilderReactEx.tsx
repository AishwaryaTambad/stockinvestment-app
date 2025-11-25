// import { FormBuilder } from "@formio/react";
// import React, { useRef, useState } from "react";

// function FormBuilderReactEx() {
//   const builderRef = useRef<any>(null);
//   const formDefinition = {
//     display: "form",
//     components: [
//       { type: "textfield", key: "firstName", label: "First Name", input: true },
//       { type: "textfield", key: "lastName", label: "Last Name", input: true },
//       {
//         type: "button",
//         key: "submit",
//         label: "Submit",
//         input: true,
//       },
//     ],
//   };
//   const handleBuilderReady = (instance: any) => {
//     builderRef.current = instance;
//     instance.setForm(formDefinition); // <-- this loads your JSON
//   };

//   const onSubmitForm = () => {
//     if (builderRef.current) {
//       const formSchema = builderRef.current.schema;
//       console.log("Current Form JSON schema:", formSchema);
//     }
//   };

//   const onChangeForm = (formSchema: any) => {
//     console.log("Form JSON schema changed:", formSchema);
//   };

//   return (
//     <div>
//       <FormBuilder
//         onChange={onChangeForm}
//         onBuilderReady={handleBuilderReady}
//         onSaveComponent={onSubmitForm}
//       />
//     </div>
//   );
// }

// export default FormBuilderReactEx;

import React, { useState } from "react";
import { Form } from '@formio/react';
import { Formio } from '@formio/js';

// Define the available components you want to show in your dropdown
const COMPONENT_OPTIONS = [
  { label: "Text Field", type: "textfield" },
  { label: "Text Area", type: "textarea" },
  { label: "Number", type: "number" },
  { label: "Checkbox", type: "checkbox" },
  { label: "Radio Buttons", type: "radio" },
  { label: "File Upload", type: "file" },
];

const initialForm = {
  display: "form",
  components: [
    {
      type: "textfield",
      key: "formHeader",
      label: "Start Building Your Form",
      input: true,
      customClass: "h4",
    },
  ],
};

function FormBuilderCustom() {
  const [formSchema, setFormSchema] = useState<any>(initialForm);

  // Function to add a new component based on selection
  const handleComponentSelect = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const type = event.target.value;
    if (!type) return;

    // 1. Generate a unique key for the new component
    const key = Formio.makeKey(type);

    // 2. Determine the label and default settings
    const selectedOption = COMPONENT_OPTIONS.find((opt) => opt.type === type);
    const defaultLabel = selectedOption
      ? selectedOption.label
      : type.charAt(0).toUpperCase() + type.slice(1);

    const newComponent = {
      type: type,
      key: key,
      label: defaultLabel,
      input: true,
      // You can add more default properties here (e.g., placeholder, required)
    };

    // 3. Update the form schema by appending the new component
    setFormSchema((prevSchema: { components: any }) => ({
      ...prevSchema,
      components: [...prevSchema.components, newComponent],
    }));

    // Reset the dropdown selection after adding the component
    event.target.value = "";
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Custom Component Adder ➕</h2>

      {/* --- Component Selector (Dropdown) --- */}
      <div style={{ marginBottom: "20px" }}>
        <label
          htmlFor="component-select"
          style={{ marginRight: "10px", fontWeight: "bold" }}
        >
          Select a Component to Add:
        </label>
        <select
          id="component-select"
          onChange={handleComponentSelect}
          defaultValue=""
          style={{ padding: "8px", minWidth: "200px" }}
        >
          <option value="" disabled>
            -- Add New Field --
          </option>
          {COMPONENT_OPTIONS.map((option) => (
            <option key={option.type} value={option.type}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* --- Rendered Form View --- */}
      <div
        style={{
          border: "1px solid #007bff",
          padding: "15px",
          minHeight: "300px",
          backgroundColor: "#f9f9f9",
        }}
      >
        <h3>Current Form Layout</h3>
        {/* The Form component renders the JSON schema */}
        <Form form={formSchema} src={""} />
      </div>

      {/* For debugging/viewing the resulting JSON */}
      <details style={{ marginTop: "20px" }}>
        <summary style={{ cursor: "pointer", fontWeight: "bold" }}>
          View Form JSON Schema
        </summary>
        <pre
          style={{
            backgroundColor: "#eee",
            padding: "10px",
            borderRadius: "4px",
          }}
        >
          {JSON.stringify(formSchema, null, 2)}
        </pre>
      </details>
    </div>
  );
}

export default FormBuilderCustom;
