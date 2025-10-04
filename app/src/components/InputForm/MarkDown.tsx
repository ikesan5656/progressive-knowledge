import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/*interface MarkDownProps {
  markdown: string;
}*/

export const MarkDown = () => {
  //const { markdown } = props;
  const [markdown, setMarkdown] = useState<string>("");

  return (
    <div>
      <textarea
        placeholder="マークダウンを入力してください"
        value={markdown}
        onChange={(e) => setMarkdown(e.target.value)}
      />
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
    </div>
  );
};
