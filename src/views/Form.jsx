import { Dropdown } from "@vibe/core/next";
import { Info } from "@vibe/icons";
import { Button, TextField, Toast, Flex } from "@vibe/core";
import { useEffect, useState } from "react";
import { dropdownOptions as options } from "../utils/dropdownOptions";
import useSubmission from "../hooks/useSubmission";

const Form = ({ boardId }) => {
  const [formData, setFormData] = useState({
    boardId: boardId,
    columnType: null,
    columnId: null,
    columnLabel: null,
  });
  const [submission, setSubmission] = useSubmission();
  const [displayToast, setToastDisplay] = useState(false);

  useEffect(() => {
    if (submission.success != null) setToastDisplay(true);
  }, [submission]);

  const isColumnIdValid = () => {
    return (
      (formData.columnId && /^(?!.*_m)[a-z_0-9]+$/.test(formData.columnId)) ||
      formData.columnId == null
    );
  };
  return (
    <Flex
      direction="row"
      justify="center"
      style={{
        margin: "16px",
      }}
    >
      <Flex
        direction="column"
        gap={8}
        style={{
          alignItems: "end",
          margin: "16px",
        }}
      >
        <div
          style={{
            width: "300px",
          }}
        >
          <Dropdown
            label="Column Type"
            placeholder="Select a column"
            options={options}
            size="small"
            onChange={(e) => {
              setFormData({
                ...formData,
                columnType: e?.value,
                columnLabel: e?.label,
              });
            }}
          />
        </div>
        <TextField
          id="column-id"
          placeholder="column_id"
          showCharCount
          title="Column Id"
          iconTooltipContent="Only lowercase charaters, numbers, and underscores are allowed"
          iconName={Info}
          onChange={(value) => {
            setFormData({ ...formData, columnId: value });
          }}
          maxLength={20}
          validation={!isColumnIdValid() && { status: "error" }}
        ></TextField>
        <Button
          id="column-copy"
          ariaLabel="Copy column"
          disabled={
            formData.columnId == null ||
            (formData.columnType == null && true) ||
            !isColumnIdValid()
          }
          onClick={() => {
            setSubmission(formData);
          }}
        >
          Create column
        </Button>
        {displayToast && (
          <Toast
            id="success-message"
            onClose={() => {
              setToastDisplay(false);
            }}
            open
            type={submission.success ? "positive" : "negative"}
          >
            {submission.message}
          </Toast>
        )}
      </Flex>
    </Flex>
  );
};

export default Form;
