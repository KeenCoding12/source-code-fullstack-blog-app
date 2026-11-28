import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

type EditorProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function ReachTextEditor({ value, onChange }: EditorProps) {
  return (
    <div className="editor">
      <ReactQuill
        theme="snow"
        value={value}
        onChange={onChange}
        placeholder="Write your story..."
      />
    </div>
  );
}
