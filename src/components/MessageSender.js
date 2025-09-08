import { useState } from "react";
import { SendHorizonal } from "lucide-react";

export default function MessageSender({ selectedPage, onLog }) {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;

    setLoading(true);
    try {
      const response = await fetch(
        `https://graph.facebook.com/v21.0/${selectedPage.id}/messages?access_token=${selectedPage.access_token}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            recipient: { id: "24428492350124845" }, 
            message: { text: message },
          }),
        }
      );
      const result = await response.json();
      onLog({ message, result });
      setMessage("");
    } catch (err) {
      alert("Error sending message!");
    } finally {
      setLoading(false);
    }
  };


  

  return (
    <div className="bg-white shadow-md rounded-2xl p-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">
        Send a Test Message
      </h3>

      <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden bg-gray-50">
        <input
          type="text"
          className="flex-1 px-4 py-3 text-sm bg-transparent outline-none text-gray-700 placeholder-gray-400"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          className={`flex items-center gap-2 px-5 py-3 text-sm font-medium text-white transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Sending..." : "Send"}
          <SendHorizonal size={18} />
        </button>
      </div>

      <p className="mt-3 text-xs text-gray-500">
        Recipient: <span className="font-mono">{`24428492350124845`}</span>
      </p>
    </div>
  );
}
