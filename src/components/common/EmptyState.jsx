import { Clapperboard } from "lucide-react";

const EmptyState = ({
  title = "Nothing to see here",
  description = "Try exploring something else.",
}) => {
  return (
    <div className="state-card empty-state">
      <Clapperboard size={40} />
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
};

export default EmptyState;