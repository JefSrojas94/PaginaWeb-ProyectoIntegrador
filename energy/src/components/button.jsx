import { useNavigate } from "react-router-dom";

const Button = ({ name, to }) => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(to)}
      className="inline-flex items-center bg-[#00D173] border-0 py-1 px-3 cursor-pointer focus:outline-none hover:bg-[#a4d5a6] rounded text-base mt-4 md:mt-0"
    >
      {name}
      <svg
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        className="w-4 h-4 ml-1"
        viewBox="0 0 24 24"
      >
        <path d="M5 12h14M12 5l7 7-7 7"></path>
      </svg>
    </button>
  );
};

export default Button;
