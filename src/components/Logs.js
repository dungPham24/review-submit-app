import { useEffect, useRef } from "react";

export default function Logs({ logs }) {
  const logEndRef = useRef(null);

  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  return (
    <div className="bg-white !h-full shadow rounded-xl p-4">
      <h2 className="font-semibold mb-2">Logs</h2>
      <div className="bg-gray-50 border rounded-lg p-3 h-80 overflow-y-auto text-sm">
        {logs.map((log, i) => (
          <div key={i} className="mb-2">
            <div className="font-medium">You: {log.message}</div>
            <pre className="text-xs bg-gray-100 p-2 rounded overflow-x-auto">
              {JSON.stringify(log.result, null, 2)}
            </pre>
          </div>
        ))}
        <div ref={logEndRef} />
      </div>
    </div>
  );
}
