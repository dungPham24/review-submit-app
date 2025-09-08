import { useState } from "react";

export default function WebhookManager({ selectedPage, onLog }) {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const subscribeWebhook = async () => {
    if (!selectedPage) return alert("Please select a Page first.");
    setLoading(true);
    setStatus(null);
   
    let feild = "messages,messaging_postbacks"

    try {
      const response = await fetch(
        `https://graph.facebook.com/v21.0/${selectedPage.id}/subscribed_apps?subscribed_fields=${feild}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            access_token: selectedPage.access_token,
          }),
        }
      );

      const result = await response.json();
      onLog({ action: "subscribe_webhook", result });
      if (result.success) {
        setStatus("✅ Subscribed successfully");
      } else {
        setStatus("❌ Failed: " + JSON.stringify(result));
      }
    } catch (err) {
      setStatus("❌ Error calling API");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-xl rounded-2xl p-6 mt-6">
      <h3 className="text-lg font-semibold mb-3 text-gray-800">
        Webhook Manager
      </h3>
      <button
        onClick={subscribeWebhook}
        disabled={loading}
        className={`px-4 py-2 rounded-xl font-medium text-white transition ${
          loading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 shadow"
        }`}
      >
        {loading ? "Subscribing..." : "Subscribe Webhook"}
      </button>
      {status && <p className="mt-3 text-sm text-gray-700">{status}</p>}
    </div>
  );
}
