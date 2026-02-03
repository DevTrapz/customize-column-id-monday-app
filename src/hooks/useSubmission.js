import { useState } from "react";
import createColumnAPI from "../utils/api";

const useSubmission = () => {
  const [submission, _setSubmission] = useState({
    success: null,
    message: null,
  });

  const setSubmission = async (formData) => {
    try {
      await createColumnAPI(formData);
      _setSubmission({
        success: true,
        message: `Successfully created ${formData.columnLabel} column`,
      });
    } catch (err) {
      debugger;
      _setSubmission({
        success: false,
        message: "Failed to create column. Try a another column Id",
      });
    }
  };

  return [submission, setSubmission];
};

export default useSubmission;
