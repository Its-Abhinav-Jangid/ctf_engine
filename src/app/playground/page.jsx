"use client";

import { useState } from "react";
import TopBar from "@/components/TopBar.jsx";
import RequestComposer from "@/components/RequestComposer.jsx";
import RequestHistory from "@/components/RequestHistory.jsx";
import TrafficInspector from "@/components/TrafficInspector.jsx";
import DatabasePanel from "@/components/DatabasePanel.jsx";
import {
  buildRawConfig,
  createMockResponse,
  databaseConfig,
  initialRequests,
} from "@/data/mockData.js";

export default function App() {
  const [method, setMethod] = useState("GET");
  const [url, setUrl] = useState("http://host.com/api/user/1");
  const [body, setBody] = useState(`{\n  "name": "New user"\n}`);
  const [requests, setRequests] = useState(initialRequests);
  const [selectedRequest, setSelectedRequest] = useState(initialRequests[0]);
  const [config, setConfig] = useState(databaseConfig);
  const [rawConfig, setRawConfig] = useState(buildRawConfig(databaseConfig));

  function sendRequest() {
    const result = createMockResponse(method, url.trim(), body);
    setRequests((current) => [result, ...current]);
    setSelectedRequest(result);
  }

  function selectRequest(request) {
    setSelectedRequest(request);
    setMethod(request.method);
    setUrl(request.url);
  }

  function updateConfig(nextConfig) {
    setConfig(nextConfig);
    setRawConfig(buildRawConfig(nextConfig));
  }

  return (
    <div className="app-shell flex h-screen min-h-[680px] flex-col overflow-hidden bg-ink text-slate-100">
      <TopBar />
      <main className="workspace-grid grid min-h-0 flex-1">
        <section className="workspace-left grid min-h-0 min-w-0">
          <RequestComposer
            method={method}
            setMethod={setMethod}
            url={url}
            setUrl={setUrl}
            body={body}
            setBody={setBody}
            onSend={sendRequest}
          />
          <RequestHistory
            requests={requests}
            selectedId={selectedRequest?.id}
            onSelect={selectRequest}
          />
          <TrafficInspector request={selectedRequest} />
        </section>
        <DatabasePanel
          config={config}
          rawConfig={rawConfig}
          setRawConfig={setRawConfig}
          onConfigChange={updateConfig}
        />
      </main>
    </div>
  );
}
