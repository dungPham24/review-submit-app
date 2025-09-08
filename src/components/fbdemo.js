import React, { useState, useEffect } from "react";

export default function FacebookChatboxDemo() {
  const [pages, setPages] = useState([]);
  const [selectedPage, setSelectedPage] = useState(null);
  const [message, setMessage] = useState("");
  const [logs, setLogs] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Load FB SDK
  useEffect(() => {
    window.fbAsyncInit = function () {
      window.FB.init({
        appId: "2642126929512727", 
        cookie: true,
        xfbml: true,
        version: "v21.0",
      });
    };

    (function (d, s, id) {
      let js,
        fjs = d.getElementsByTagName(s)[0];
      if (d.getElementById(id)) return;
      js = d.createElement(s);
      js.id = id;
      js.src = "https://connect.facebook.net/en_US/sdk.js";
      fjs.parentNode.insertBefore(js, fjs);
    })(document, "script", "facebook-jssdk");
  }, []);

  // Login + lấy danh sách page
  const handleLogin = () => {
    if (!window.FB) return;

    window.FB.login(
      function (response) {
        if (response.authResponse) {
          setIsLoggedIn(true);
          // Lấy danh sách page user quản lý
          window.FB.api("/me/accounts", "GET", {}, function (res) {
            console.log("Pages:", res);
            if (res && res.data) {
              setPages(res.data);
            } else {
              alert("Không tìm thấy Page nào. Hãy chắc chắn bạn đã cấp quyền.");
            }
          });
        } else {
          alert("Login failed or cancelled.");
        }
      },
      {
        scope: "pages_show_list,pages_manage_metadata,pages_messaging,business_management",
      }
    );
  };

  // Gửi tin nhắn bằng Page Access Token
  const sendMessage = async () => {
    if (!selectedPage || !message) {
      alert("Please select a Page and enter a message.");
      return;
    }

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
      setLogs((prev) => [...prev, { message, result }]);
      setMessage(""); // reset sau khi gửi
    } catch (err) {
      console.error(err);
      alert("Error sending message!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-lg">
        <h1 className="text-xl font-bold mb-4 text-center">
          Facebook Chatbox Demo
        </h1>

        {!isLoggedIn ? (
          <button
            onClick={handleLogin}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 w-full mb-4"
          >
            Login with Facebook
          </button>
        ) : (
          <>
            <label className="block mb-2 text-sm font-medium">
              Select Page
            </label>
            <select
              className="w-full border rounded-lg p-2 mb-4"
              onChange={(e) =>
                setSelectedPage(pages.find((p) => p.id === e.target.value))
              }
            >
              <option value="">-- Choose a Page --</option>
              {pages.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>

            {selectedPage && (
              <>
                <p className="text-xs text-gray-500 mb-2 break-all">
                  Page Access Token:{" "}
                  <span className="font-mono">{selectedPage.access_token}</span>
                </p>

                <label className="block mb-2 text-sm font-medium">
                  Message
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    className="flex-1 border rounded-lg p-2"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Enter message..."
                  />
                  <button
                    onClick={sendMessage}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                  >
                    Send
                  </button>
                </div>
              </>
            )}
          </>
        )}

        <div className="mt-6">
          <h2 className="font-semibold mb-2">Logs</h2>
          <div className="bg-gray-50 border rounded-lg p-3 h-40 overflow-y-auto text-sm">
            {logs.map((log, i) => (
              <div key={i} className="mb-2">
                <div className="font-medium">You: {log.message}</div>
                <pre className="text-xs bg-gray-100 p-2 rounded overflow-x-auto">
                  {JSON.stringify(log.result, null, 2)}
                </pre>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
