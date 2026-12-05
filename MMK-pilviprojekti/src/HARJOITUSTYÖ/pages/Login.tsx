import LoginForm from "../../LoginForm";

function Login() {
  return (
    <main className="login-page">
      <h1>Welcome to DogFinder</h1>
      <p>Log in to save your favourite dog breeds.</p>

      <LoginForm />
    </main>
  );
}

export default Login;