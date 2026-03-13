import { useParams } from "react-router-dom";

const FAQ: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return (
    <div>
      <h1>FAQ</h1>
      <p>FAQ ID: {id}</p>
    </div>
  );
};

export default FAQ;