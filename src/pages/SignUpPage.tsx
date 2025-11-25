import RegistrationForm from "../components/RegistrationForm/RegistrationForm";

const SignUpPage = () => {
  return (
    <div>
      {/* <h1 style={styles.heading}>Create Your Account</h1> */}

      {/* Rendering the form */}
      <RegistrationForm />
    </div>
  );
};

const styles = {
  pageWrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: "60px",
    padding: "20px",
  },
  heading: {
    fontSize: "28px",
    marginBottom: "20px",
  },
};

export default SignUpPage;
