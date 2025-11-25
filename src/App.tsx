import { BrowserRouter, Routes, Route } from "react-router-dom";
import FormBuilderExample from "./components/FormBuilderEx";
// import SignUpPage from "./pages/SignUpPage";
// import SignInPage from "./pages/SignInPage";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "@formio/js/dist/formio.full.min.css"; // Form.io CSS
import "@fortawesome/fontawesome-free/css/all.min.css"; // Icons (optional)
import FormBuilderCustom from "./components/FormBuilderReactEx";
import CustomisedFormBuilder from "./components/CustomisedFormBuilder";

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
      <FormBuilderExample />
      Form builder react
      {/* <FormBuilderCustom /> */}
      {/* <CustomisedFormBuilder /> */}
    </div>
  );
}

export default App;
