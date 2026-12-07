"use client";

import { useState } from "react";
import TopBar from "@/components/TopBar.jsx";
import RequestComposer from "@/components/RequestComposer.jsx";
import RequestHistory from "@/components/RequestHistory.jsx";
import TrafficInspector from "@/components/TrafficInspector.jsx";
import { createResponse, initialRequests } from "@/data/getData.js";
import { useDatabaseStorage } from "@/store/databaseStore";

export default function Burpsuite({
  loggedInUserId,
  initialUrl,
  initialRequests = [],
}) {
  const [method, setMethod] = useState("GET");
  const [url, setUrl] = useState(initialUrl || "http://host.com/api/users/1");
  const [body, setBody] = useState("{}");
  const [requests, setRequests] = useState(initialRequests);
  const [selectedRequest, setSelectedRequest] = useState(initialRequests[0]);
  const [userId, setUserId] = useState(loggedInUserId);
  const initialized = useDatabaseStorage((s) => s.initialized);

  function sendRequest() {
    const result = createResponse(method, url.trim(), body, userId);
    setRequests((current) => [result, ...current]);
    setSelectedRequest(result);
  }

  function selectRequest(request) {
    setSelectedRequest(request);
    setMethod(request.method);
    setUrl(request.url);
  }

  if (!initialized) {
    return null;
  }
  return (
    <div className="app-shell flex h-screen min-h-[680px] flex-col overflow-hidden bg-ink text-slate-100">
      <TopBar showFlag={true} title="CTF Engine" userId={userId} />
      <main className="workspace-grid min-h-0 flex-1">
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
      </main>
    </div>
  );
}
