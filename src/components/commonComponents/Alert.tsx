import { AlertTitle } from "@mui/material";
import Alert from "@mui/material/Alert";

const AlertBox = (props: any) => {
  const { severity, message, messageTitle } = props;
  return (
    <div>
      <Alert severity={severity}>
        <AlertTitle>{messageTitle}</AlertTitle>
        {message}
      </Alert>
    </div>
  );
};

export default AlertBox;
