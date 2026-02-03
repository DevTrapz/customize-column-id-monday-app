import mondaySdk from "monday-sdk-js";

const monday = mondaySdk();

const createColumnAPI = async ({ boardId, columnType, columnId }) => {
  try {
    await monday.api(
      `
    mutation CreateColumn (
      $boardId: ID!
      $columnId: String!
      $title: String!
      $columnType: ColumnType!
      ) {
        create_column (
          board_id: $boardId
          id: $columnId
          title: $title
          column_type: $columnType
          ) {
            type
            id
            }
            }`,
      {
        variables: {
          boardId: boardId,
          columnId: columnId,
          title: columnId,
          columnType: columnType,
        },
        apiVersion: "2026-01",
      },
    );
  } catch (err) {
    debugger;
    throw new Error(err);
  }
};

export default createColumnAPI;
