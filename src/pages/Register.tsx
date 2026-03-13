import { useParams } from "react-router-dom";

const Register: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return (
    <div>
      <h1>Register</h1>
      <p>Register ID: {id}</p>
    </div>
  );
};

export default Register;