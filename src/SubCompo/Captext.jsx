import React from 'react'

const Captext = () => {
  const text = [
    "Modern terminal",
    "Dual-pane SFTP",
    "Port forwarding",
    "Keychain vault",
    "50+ themes",
    "E2E sync",
    "Split panes",
    "Grid / list / tree",
    "Inline editor",
    "Snippets",
    "Session search",
    "⌘K palette"
  ]

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {text.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl"
          >
            {/*square dot */}
            <span className="w-2.5 h-2.5 bg-emerald-600"></span>

            <p className="text-[12px]">
              {item}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Captext