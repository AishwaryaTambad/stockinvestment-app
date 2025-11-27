import React, { useEffect, useRef } from "react";
// import { Formio } from "formiojs";
import { Formio } from "@formio/js";
// import { dummySchema } from "../schema";
import "../App.css";

export interface SampleBuilderProps {
  onSchemaChange: (schema: any) => void;
}

export const dummySchema = {
  components: [
    {
      type: "textfield",
      key: "firstName",
      label: "First Name",
      placeholder: "Enter your first name",
      input: true,
    },
    {
      type: "number",
      key: "age",
      label: "Age",
      input: true,
    },
    {
      type: "email",
      key: "email",
      label: "Email",
      placeholder: "Enter your email",
      input: true,
      customClass: "text-field",
    },
    {
      type: "button",
      action: "submit",
      label: "Submit",
      theme: "primary",
      input: true,
    },
  ],
};

export const FormBuilderComponent: React.FC<SampleBuilderProps> = ({
  onSchemaChange,
}) => {
  const builderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!builderRef.current) return;

    const options = {
      hooks: {
        render: (component: any) => {
          if (component.component.key === "email") {
            const input = component.refs.input;
            if (input) {
              input.classList.add("text-field"); // 👈 input gets the class
            }
          }
        },
      },
      builder: {
        premium: false,
      },
    };

    // initialize the builder
    (Formio as any)
      .builder(builderRef.current, dummySchema, options)
      .then(
        (builder: {
          on: (arg0: string, arg1: (evt: any, fn: Function) => void) => void;
        }) => {
          // 🔵 Builder change event
          builder.on("change", (evt) => {
            console.log("BUILDER CHANGE EVENT:", evt);
            if (evt?.components) {
              console.log("components", evt.components);
              onSchemaChange({ ...evt, components: [...evt.components] });
              console.log("Updated Schema:", evt);
            }
          });

          console.log("builder ref", builderRef.current?.className);

          builder.on("change", (componentInfo) => {
            // builder.webform is the underlying Formio form instance in the builder UI
            const compInstance = builder?.webform.getComponent(
              componentInfo.key
            );
            // compInstance.component.customClass = "text-field";
            console.log("Added component instance:", compInstance);

            if (compInstance) {
              compInstance.component.customClass = "text-field";
              // addClass adds a CSS class to the component’s wrapper (outer div)
              // compInstance.addClass("text-field");
            }
          });

          // builder.on("render", () => {
          //   const emailComp = builder.instance.getComponent("email"); // 👈 correct API
          //   if (emailComp?.refs?.input) {
          //     emailComp.refs.input.classList.add("text-field");
          //   }
          // });
        }
      );
  }, []);

  return (
    <>
      <div ref={builderRef} />
    </>
  );
};
