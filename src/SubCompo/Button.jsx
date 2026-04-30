import { ArrowRight } from "lucide-react";

const Button = () => {
  const buttons = ["Download", "View on GitHub"];

  return (
    <div className="flex justify-center gap-2 mt-8">
      {buttons.map((text, i) => {
        const isGithub = text === "View on GitHub";

        const baseClass = `group px-4 py-1 rounded flex items-center gap-2 
        transition-all duration-200 active:scale-95`;

        const styleClass = isGithub
          ? "border text-gray-700 hover:bg-gray-300/30"
          : "bg-green-500 text-white hover:bg-green-600 hover:-translate-y-0.5 hover:shadow-md";

        const href = isGithub
          ? "https://github.com/binaricat/Netcatty"
          : "https://github.com/binaricat/Netcatty/releases/tag/v1.1.0";

        return (
          <a
            key={i}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${baseClass} ${styleClass}`}
          >
            {isGithub ? (
              <>
                <span>{text}</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </>
            ) : (
              text
            )}
          </a>
        );
      })}
    </div>
  );
};

export default Button;