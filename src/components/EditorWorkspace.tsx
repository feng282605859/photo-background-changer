import PreviewCanvas from "./PreviewCanvas";
import BackgroundPanel from "./BackgroundPanel";
import ExportBar from "./ExportBar";

export default function EditorWorkspace() {
  return (
    <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <PreviewCanvas />
        <BackgroundPanel />
      </div>
      <ExportBar />
    </div>
  );
}
