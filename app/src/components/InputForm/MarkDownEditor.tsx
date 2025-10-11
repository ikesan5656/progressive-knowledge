import { styled, TextField } from "@mui/material";

const CustomTextField = styled(TextField)({
  "& .MuiOutlinedInput-root": {
    borderRadius: 0,
  },
  "& fieldset": {
    border: "none",
  },
  boxShadow: "none",
  outline: "none",
});

interface MarkDownEditorProps {
  value: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  multiline?: boolean;
  fullWidth?: boolean;
  minRows?: number;
}

const MarkDownEditor = (props: MarkDownEditorProps) => {
  const { value, onChange, multiline, fullWidth, minRows } = props;
  return (
    <CustomTextField
      value={value}
      onChange={onChange}
      multiline={multiline}
      fullWidth={fullWidth}
      minRows={minRows}
    />
  );
};

export default MarkDownEditor;
