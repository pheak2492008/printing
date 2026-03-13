import { useParams } from "react-router-dom";

const Login: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return (
    <div>
      <h1>Login</h1>
      <p>Login ID: {id}</p>
    </div>
  );
};

export default Login;