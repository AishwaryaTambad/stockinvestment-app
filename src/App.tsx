import { BrowserRouter, Routes, Route } from "react-router-dom";
import FormBuilderExample from "./components/FormBuilderEx";
// import SignUpPage from "./pages/SignUpPage";
// import SignInPage from "./pages/SignInPage";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "@formio/js/dist/formio.full.min.css"; // Form.io CSS
import "@fortawesome/fontawesome-free/css/all.min.css"; // Icons (optional)
import FormBuilderCustom from "./components/FormBuilderReactEx";
import CustomisedFormBuilder from "./components/CustomisedFormBuilder";
import { FormBuilderComponent } from "./components/FormBuilderJSEx";
import FormBuilderParent from "./components/FormBuilderParent";

function App() {
  return (
    // <BrowserRouter>
    //   <Routes>
    //     {/* <Route path="/" element={<HomePage />} /> */}
    //     <Route path="/signup" element={<SignUpPage />} />
    //     <Route path="/signin" element={<SignInPage />} />
    //   </Routes>
    // </BrowserRouter>

    <div>
      {/* <FormBuilderExample /> */}
      <FormBuilderComponent
        onSchemaChange={function (schema: any): void {
          throw new Error("Function not implemented.");
        }}
      />

      <FormBuilderParent />
      {/* Form builder react */}
      {/* <FormBuilderCustom /> */}
      {/* <CustomisedFormBuilder /> */}
    </div>
  );
}

export default App;
