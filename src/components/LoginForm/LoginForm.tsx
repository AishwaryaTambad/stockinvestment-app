import {
  Box,
  Button,
  FormControl,
  InputLabel,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState, type ChangeEvent } from "react";
import "./loginForm.css";

const Login: React.FC = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");

  const handleOnUserName = (e: ChangeEvent<HTMLInputElement>) => {
    console.log("event", e.target.value);
    setUserName(e.target.value);
  };

  const handleOnPassword = (e: ChangeEvent<HTMLInputElement>) => {
    console.log("event", e.target.value);
    setPassword(e.target.value);
  };

  const handleOnLogin = () => {};

  return (
    <>
      <div className="box-wrapper">
        <Box
          component="section"
          sx={{
            p: 2,
            mt: 15,
            width: "50%",
            height: "400px",
            border: "1px solid #cfd8dc",
            borderRadius: "4px",
          }}
        >
          <Typography variant="h5" sx={{ flexGrow: 1 }}>
            Login
          </Typography>
          <FormControl sx={{ mt: 1 }} variant="standard" fullWidth>
            <InputLabel htmlFor="username">
              Username <span style={{ color: "red" }}>*</span>
            </InputLabel>
            <TextField
              id="outlined-basic"
              fullWidth
              sx={{ mt: 6 }}
              variant="outlined"
              placeholder="Enter username"
              value={userName}
              onChange={handleOnUserName}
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
              variant="outlined"
              placeholder="Enter password"
              value={password}
              onChange={handleOnPassword}
            />
            <Button sx={{ mt: 2 }} variant="contained" onClick={handleOnLogin}>
              Login
            </Button>
          </FormControl>
        </Box>
      </div>
    </>
  );
};

export default Login;
