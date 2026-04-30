import React from "react";
import { FaCat } from "react-icons/fa";
import { SiOpenai } from "react-icons/si";



const Numsec = () => {
  const agents = [
  {
    name: "Catty Agent",
    id: "catty.agent",
    desc: "Built-in ops partner. Understands your hosts and runs the right commands.",
    badge: "NATIVE",
    icon: FaCat,
    color: "text-blue-400",
  },
  {
    name: "Claude Code",
    id: "claude.agent",
    desc: "Anthropic's coding agent, wired to every pane.",
    badge: "PLUG-IN",
    icon: "src/assets/img/claude.svg",
  },
  {
    name: "Codex CLI",
    id: "codex.agent",
    desc: "OpenAI's open-source CLI, running right in your session.",
    badge: "PLUG-IN",
    icon: SiOpenai,
    color: "text-green-400",
  },
];
  return (
    <div className="max-w-7xl mx-auto p-4 flex flex-col md:flex-row gap-6">
      {agents.map((agent, index) => {
        const isImage = typeof agent.icon === "string";
        const Icon = agent.icon;

        return (
          <div
            key={index}
            className="bg-[#0B0F14] border border-gray-800 rounded-xl p-6 
                       hover:border-gray-600 transition flex-1"
          >
            {/* Top Row */}
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-gray-400">
                <span className="text-green-400 mr-2">●</span>
                {agent.id}
              </span>

              <span className="text-xs border border-green-500 text-green-400 px-2 py-1 rounded-md">
                {agent.badge}
              </span>
            </div>

            {/* Icon */}
            <div className="mb-4">
              {isImage ? (
                <img
                  src={agent.icon}
                  alt={agent.name}
                  className="w-10 h-10 object-contain p-2 bg-[#111] rounded-lg border border-gray-700"
                />
              ) : (
                <div className={`text-4xl ${agent.color}`}>
                  <Icon />
                </div>
              )}
            </div>

            {/* Title */}
            <h2 className="text-xl font-semibold text-white mb-2">
              {agent.name}
            </h2>

            {/* Description */}
            <p className="text-gray-400 text-sm">
              {agent.desc}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default Numsec;