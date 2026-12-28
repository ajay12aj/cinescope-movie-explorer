import { LoaderCircle } from "lucide-react";

const Loader = ({ label = "Loading..." }) => {
  return (
    <div className="loader-wrapper">
      <LoaderCircle className="loader-icon" size={36} />
      <p>{label}</p>
    </div>
  );
};

export default Loader;