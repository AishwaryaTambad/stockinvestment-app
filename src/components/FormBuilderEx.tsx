import { FormBuilder } from "@formio/react";

const FormBuilderExample = () => {
  const formDefinition = {
    display: "form",
    components: [
      {
        type: "textfield",
        key: "firstName",
        label: "First Name",
        input: true,
      },
      {
        type: "textfield",
        key: "lastName",
        label: "Last Name",
        input: true,
      },
      {
        type: "button",
        key: "submit",
        label: "Submit",
        input: true,
      },
    ],
  };

  const handleChange = (formSchema: any) => {
    console.log("Form JSON schema changed:", formSchema);
  };

  const handleBuilderReady = (instance: any) => {
    console.log("FormBuilder instance is ready:", instance);
  };

  return (
    <>
      <FormBuilder
        form={formDefinition}
        onChange={handleChange}
        onBuilderReady={handleBuilderReady}
      />
    </>
  );
};
export default FormBuilderExample;

// import { FormBuilder } from "@formio/react";
// import { useEffect, useRef, useState } from "react";
// import { Components } from "@formio/js";

// const componentTypes = [
//   "textField",
//   "textarea",
//   "number",
//   "checkbox",
//   "select",
//   "button",
// ];

// const FormBuilderExample = () => {
//   const builderRef = useRef<any>(null);
//   // const [selectedType, setSelectedType] = useState("");
//   const [componentTypes, setComponentTypes] = useState<string[]>([]);

//   // const formDefinition = {
//   //   display: "form",
//   //   components: [
//   //     { type: "textfield", key: "firstName", label: "First Name", input: true },
//   //     { type: "textfield", key: "lastName", label: "Last Name", input: true },
//   //     {
//   //       type: "button",
//   //       key: "submit",
//   //       label: "Submit",
//   //       input: true,
//   //     },
//   //   ],
//   // };

//   useEffect(() => {
//     setComponentTypes(Object.keys(Components.components));
//     console.log("FormBuilderExample mounted", Components.components);
//   }, []);

//   // useEffect(() => {
//   //   if (!selectedType) return;

//   //   const previewDiv = document.getElementById("preview-container");
//   //   if (!previewDiv) return;
//   //   previewDiv.innerHTML = ""; // Clear previous preview

//   //   // Create default schema for each component
//   //   const schemaMap: any = {
//   //     button: {
//   //       type: "button",
//   //       label: "Click Me",
//   //       key: "myButton",
//   //       action: "submit",
//   //       theme: "primary",
//   //       input: true,
//   //     },
//   //   };

//   //   // Fallback for other components
//   //   const schema = schemaMap[selectedType] || {
//   //     type: selectedType,
//   //     label: selectedType + " Example",
//   //     key: selectedType,
//   //     input: true,
//   //   };

//   //   // Create Form.io component instance (pass required arguments to satisfy types)
//   //   const instance = Components.create(schema, {}, {});

//   //   // Render into preview div
//   //   instance.attach(previewDiv);
//   // }, [selectedType]);

//   // const handleBuilderReady = (instance: any) => {
//   //   builderRef.current = instance;
//   //   instance.setForm(formDefinition); // <-- this loads your JSON
//   // };

//   // const onSubmitForm = () => {
//   //   if (builderRef.current) {
//   //     const formSchema = builderRef.current.schema;
//   //     console.log("Current Form JSON schema:", formSchema);
//   //   }
//   // };

//   // const onChangeForm = (formSchema: any) => {
//   //   console.log("Form JSON schema changed:", formSchema);
//   // };

//   // return (
//   //   <>
//   //     <div style={{ padding: 20 }}>
//   //       <h3>Select Component</h3>

//   //       <select
//   //         value={selectedType}
//   //         onChange={(e) => setSelectedType(e.target.value)}
//   //       >
//   //         <option value="">-- Choose component --</option>
//   //         {componentTypes.map((type) => (
//   //           <option key={type} value={type}>
//   //             {type}
//   //           </option>
//   //         ))}
//   //       </select>
//   //       {selectedType }

//   //       <h3 style={{ marginTop: 20 }}>Component Preview</h3>

//   //       <div
//   //         id="preview-container"
//   //         style={{
//   //           padding: 15,
//   //           border: "1px solid #ccc",
//   //           borderRadius: 6,
//   //           marginTop: 10,
//   //         }}
//   //       />
//   //     </div>
//   //   </>
//   //   // <FormBuilder
//   //   //   onChange={onChangeForm}
//   //   //   onBuilderReady={handleBuilderReady}
//   //   //   onSaveComponent={onSubmitForm}
//   //   // />
//   // );

//   const [selectedType, setSelectedType] = useState("");

//   useEffect(() => {
//     if (!selectedType) return;

//     const previewDiv = document.getElementById("preview-container");
//     if (!previewDiv) return;

//     // Clear previous component
//     previewDiv.innerHTML = "";

//     // Create schema dynamically
//     const schema: any = {
//       type: selectedType,
//       inputType: "text",
//       label: selectedType.toUpperCase(),
//       key: selectedType,
//       input: true,
//     };

//     try {
//       // Create Form.io component instance (provide options and parent args to satisfy types)
//       const instance = Components.create(schema, {}, {});

//       // Attach to DOM
//       instance.attach(previewDiv);
//       console.log("Rendered component:", instance);
//     } catch (err) {
//       console.error("Error rendering component:", err);
//     }
//   }, [selectedType]);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Select a Form.io Component</h2>

//       <select
//         value={selectedType}
//         onChange={(e) => setSelectedType(e.target.value)}
//         style={{ padding: "8px", width: "200px" }}
//       >
//         <option value="">-- Select Component --</option>
//         {componentTypes.map((type) => (
//           <option key={type} value={type}>
//             {type}
//           </option>
//         ))}
//       </select>

//       <h3 style={{ marginTop: "20px" }}>Preview:</h3>

//       <div
//         id="preview-container"
//         style={{
//           border: "1px solid #ccc",
//           padding: "20px",
//           minHeight: "100px",
//           marginTop: "10px",
//           backgroundColor: "#fafafa",
//         }}
//       ></div>
//     </div>
//   );
// };

// export default FormBuilderExample;
