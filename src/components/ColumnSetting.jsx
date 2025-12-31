import { Flex } from "@vibe/core";
import { SplitButton, SplitButtonMenu, MenuItem, TextField } from "@vibe/core";

import { AlignRight, Broom } from "@vibe/icons";

const ColumnSetting = () => {
  return (
    <Flex
      direction="column"
      style={{
        alignItems: "end",
        margin: "16px",
      }}
    >
      <TextField
        iconName
        id="column-id"
        placeholder="custom_status_id"
        showCharCount
        title="Column Id"
        validation={{
          text: "Copy this column and set a custom column id",
        }}
      ></TextField>
      <SplitButton
        id="column-copy"
        ariaLabel="Copy column"
        secondaryDialogContent={
          <SplitButtonMenu id="column-column-menu">
            <MenuItem
              id="column-copy-cleanup"
              icon={Broom}
              title="Copy column & delete original"
            />
          </SplitButtonMenu>
        }
      >
        Copy column
      </SplitButton>
    </Flex>
  );
};

export default ColumnSetting;
