import { useState, type ChangeEvent } from "react";
import {
  Alert,
  AlertTitle,
  Box,
  Button,
  FormControl,
  InputLabel,
  TextField,
  Typography,
} from "@mui/material";
import "./registrationForm.css";
import type { Registration } from "../../models/Auth";
import { createUser } from "../../services/authServices";

const RegistrationForm = () => {
  const [showAlert, setAlertStatus] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState<Registration>({
    name: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleOnChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    console.log("name", name, value);
    setFormData((prevFormData) => ({
      ...prevFormData, // Copy all existing fields
      [name]: value, // Update only the field whose name matches the input's name
    }));
  };

  const handleOnSignUp = async () => {
    console.log("hellloo");
    try {
      const response = await createUser(formData);
      console.log("response", response);
    } catch (error: any) {
      if (error.response.data.message) {
        setErrorMessage(error.response.data.message);
        setAlertStatus(true);
      }
    }
  };

  return (
    <>
      {/* <div className="box-wrapper">
        <Box
          component="section"
          sx={{
            p: 2,
            mt: 8,
            width: "50%",
            height: "540px",
            border: "1px solid #cfd8dc",
            borderRadius: "4px",
          }}
        >
          <Typography variant="h5" sx={{ flexGrow: 1, textAlign: "center" }}>
            Sign up
          </Typography>

          <FormControl sx={{ mt: 1 }} variant="standard" fullWidth>
            <InputLabel htmlFor="name">
              Name <span style={{ color: "red" }}>*</span>
            </InputLabel>
            <TextField
              id="outlined-basic"
              fullWidth
              sx={{ mt: 6 }}
              name="name"
              variant="outlined"
              placeholder="Enter full name"
              value={formData.name}
              onChange={handleOnChange}
            />
          </FormControl>

          <FormControl sx={{ mt: 1 }} variant="standard" fullWidth>
            <InputLabel htmlFor="username">
              Username <span style={{ color: "red" }}>*</span>
            </InputLabel>
            <TextField
              id="outlined-basic"
              fullWidth
              sx={{ mt: 6 }}
              name="username"
              variant="outlined"
              placeholder="Enter username"
              value={formData.username}
              onChange={handleOnChange}
            />
          </FormControl>

          <FormControl variant="standard" fullWidth>
            <InputLabel htmlFor="password">
              Password <span style={{ color: "red" }}>*</span>
            </InputLabel>
            <TextField
              id="outlined-basic"
              fullWidth
              type="password"
              sx={{ mt: 6 }}
              name="password"
              variant="outlined"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleOnChange}
            />
          </FormControl>
          <FormControl variant="standard" fullWidth>
            <InputLabel htmlFor="confirmPassword">
              Confirm Password <span style={{ color: "red" }}>*</span>
            </InputLabel>
            <TextField
              id="outlined-basic"
              fullWidth
              type="password"
              sx={{ mt: 6 }}
              name="confirmPassword"
              variant="outlined"
              placeholder="Enter password"
              value={formData.confirmPassword}
              onChange={handleOnChange}
            />
          </FormControl>
          <div
            className=""
            style={{ display: "flex", justifyContent: "center" }}
          >
            <Button sx={{ mt: 2 }} variant="contained" onClick={handleOnSignUp}>
              Sign up
            </Button>
          </div>
        </Box>
      </div> */}

      <div></div>
    </>
  );
};

export default RegistrationForm;
