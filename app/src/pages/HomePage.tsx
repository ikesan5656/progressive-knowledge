import {
  LateralDivisionContainer,
  PageContainer,
} from "@/components/common/Containers";
import MarkDownEditor from "@/components/InputForm/MarkDownEditor";
import { Box, Divider, styled } from "@mui/material";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// 横方向分割コンテナ
export const EditContainer = styled(Box)({
  maxWidth: "50%",

  width: "50%",
  height: "100%",
  minHeight: "300px",
  padding: 0, // 必要なら調整
  margin: 0, // 必要なら調整
  boxSizing: "border-box",

  display: "flex", // 必要ならflexで揃える
  alignItems: "start", // 垂直中央揃え
  justifyContent: "start", // 水平中央揃え
  flexDirection: "column",
  overflowY: "auto" /* 子だけ縦スクロール */,
});

const HomePage = () => {
  const [markdown, setMarkdown] = useState<string>("");

  return (
    <PageContainer>
      <LateralDivisionContainer>
        <EditContainer>
          <MarkDownEditor
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            multiline
            fullWidth
            minRows={19}
          />
        </EditContainer>
        <Divider
          orientation="vertical"
          variant="middle"
          flexItem
          sx={{ borderRightWidth: 10 }}
        />
        <EditContainer>
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              p: (props) => <p style={{ whiteSpace: "pre-line" }} {...props} />,
            }}
          >
            {markdown}
          </ReactMarkdown>
        </EditContainer>
      </LateralDivisionContainer>
    </PageContainer>
  );
};

export default HomePage;
