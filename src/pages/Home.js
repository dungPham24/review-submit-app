import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import LoginButton from "../components/LoginButton";

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [pages, setPages] = useState([]);
  const navigate = useNavigate();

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

  const handleLogin = () => {
    if (!window.FB) return;

    window.FB.login(
      function (response) {
        if (response.authResponse) {
          setIsLoggedIn(true);
          window.FB.api("/me/accounts", "GET", {}, function (res) {
            if (res && res.data) {
              setPages(res.data);
              navigate("/dashboard", { state: { pages: res.data } });
            } else {
              alert("Không tìm thấy Page nào.");
            }
          });
        } else {
          alert("Login failed or cancelled.");
        }
      },
      {
        scope:
          "pages_show_list,pages_manage_metadata,pages_messaging,business_management",
      }
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-md w-full text-center">
        <h1 className="text-2xl font-bold mb-4">Facebook Chatbox Demo</h1>
        <p className="text-gray-600 mb-6">
          Sign in to manage your Page and try sending a message using the Messenger API.
        </p>
        <LoginButton onClick={handleLogin} />
      </div>
    </div>
  );
}
