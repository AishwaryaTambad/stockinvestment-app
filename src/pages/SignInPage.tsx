import LoginForm from "../components/LoginForm/LoginForm";

const SignInPage = () => {
  return (
    <div>
      <h1 style={styles.heading}>Login in to your account</h1>

      {/* Rendering the form */}
      <LoginForm />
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

export default SignInPage;
