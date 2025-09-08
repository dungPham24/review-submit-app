import { useState } from "react";
import { CheckCircle2, Facebook } from "lucide-react";

export default function PageSelector({ pages, onSelect }) {
  const [selectedId, setSelectedId] = useState(null);

  const handleSelect = (page) => {
    setSelectedId(page.id);
    onSelect(page);
  };

  return (
    <div className="bg-white shadow-md rounded-2xl p-6">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">
        Select a Facebook Page
      </h2>

      <div className="grid gap-3">
        {pages.map((p) => (
          <button
            key={p.id}
            onClick={() => handleSelect(p)}
            className={`flex items-center justify-between w-full p-4 rounded-xl border transition 
              ${
                selectedId === p.id
                  ? "border-green-500 bg-green-50"
                  : "border-gray-200 hover:border-gray-400"
              }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <Facebook size={20} />
              </div>
              <div className="text-left">
                <p className="font-medium text-gray-800">{p.name}</p>
                <p className="text-xs text-gray-500">ID: {p.id}</p>
              </div>
            </div>

            {selectedId === p.id && (
              <CheckCircle2 className="text-green-500" size={20} />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
