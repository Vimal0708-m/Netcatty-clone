import React from 'react'

const Workflocard = () => {
  const card = [
    {
      number: "01",
      title: "Connect",
      desc: "Open a host from the keychain. Keys sync end-to-end encrypted across machines.",
      address: "ssh ops@prod-db-01"
    },
    {
      number: "02",
      title: "Ask",
      desc: "Describe the problem in plain English — the agent plans the commands.",
      address: "catty: why is writes p99 climbing?"
    },
    {
      number: "03",
      title: "Execute",
      desc: "Review and run. Multi-host in one click. Streams results in-line.",
      address: "→ 12 hosts · 0.8s · ok"
    },
    {
      number: "04",
      title: "Verify",
      desc: "Diff output, edit config in the built-in editor, commit the fix.",
      address: "→ git commit -m 'bump wal size'"
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-7xl mx-auto px-6 py-12">
      {card.map((item, i) => (
        <div
          key={i}
          className="p-6 rounded-2xl  shadow-lg"
        >
          <p className="text-emerald-600 font-semibold text-sm">
            {item.number}
          </p>

          <h3 className="text-2xl font-semibold mt-2">
            {item.title}
          </h3>

          <p className="text-[12px] mt-2">
            {item.desc}
          </p>

         <p className="mt-4 max-w-full text-[12px] px-3 py-1.5 rounded-md 
         bg-[#0a0a0a] text-gray-400 border border-gray-800
         overflow-hidden whitespace-nowrap text-ellipsis">
          {item.address}
        </p>
        </div>
      ))}
    </div>
  )
}

export default Workflocard