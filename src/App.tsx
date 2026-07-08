import { useAppStore } from "./store";
import UploadZone from "./components/UploadZone";
import EditorWorkspace from "./components/EditorWorkspace";
import ProcessingOverlay from "./components/ProcessingOverlay";

export default function App() {
  const phase = useAppStore((s) => s.phase);

  return (
    <div className="h-full flex flex-col bg-void">
      {phase === "upload" && <UploadZone />}
      {(phase === "processing" || phase === "editing") && <EditorWorkspace />}
      <ProcessingOverlay />
    </div>
  );
}
