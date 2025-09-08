import { useLocation } from "react-router-dom";
import { useState } from "react";
import PageSelector from "../components/PageSelector";
import MessageSender from "../components/MessageSender";
import Logs from "../components/Logs";
import WebhookManager from "../components/WebhookManager";

export default function Dashboard() {
  const location = useLocation();
  const { pages } = location.state || { pages: [] };

  const [selectedPage, setSelectedPage] = useState(null);
  const [logs, setLogs] = useState([]);

  return (
    <div className="min-h-screen w-[800px] m-auto bg-gray-100 p-6 flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-center">Dashboard</h1>

      <PageSelector pages={pages} onSelect={setSelectedPage} />

      {selectedPage && (
        <>
          <WebhookManager selectedPage={selectedPage}  onLog={(log) => setLogs((prev) => [...prev, log])} />
          <MessageSender
            selectedPage={selectedPage}
            onLog={(log) => setLogs((prev) => [...prev, log])}
          />
          <Logs logs={logs} />
        </>
      )}
    </div>
  );
}
