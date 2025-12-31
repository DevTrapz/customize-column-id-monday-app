# Project Outline - Set Custom Column Id monday app

## Objective

To develop a monday app to add columns with specific Column IDs, to ensure consistent board structure across all client accounts.

## Background

The current board management system, built on Monday.com, is limited by its handling of Column IDs. This project is critical to solving the following core pain points:

- **Random Assignment:** When users manually add a column, monday automatically assigns an inconsistent, sometimes protected ID instead of a standard identifier.
- **Lack of Control (Custom Renaming):** Users cannot manually define or rename these critical Column IDs to be consistent with internal standards, which limits manual control over board structure.
- **Scalability Issue:** This random assignment means that adding the same column to different client boards results in different Column IDs on each board. This inconsistency prevents the use of standardized features across separate clients, making board maintenance non-scalable.

The objective is to introduce a "Column ID Naming" app that acts as a simple interface to allow users to override Monday.com's default behavior and define a specific, standardized Column ID for any column they create or modify.

## Deliverables

The deliverables represent the tangible outcomes, features, and assets that will be created during this project.

| Item                   |  Type   | Description                                                                              |           Hours |
| :--------------------- | :-----: | :--------------------------------------------------------------------------------------- | --------------: |
| Installable Monday App |  Asset  | Monday app that adds a custom column setting to create a copy with a specified column id |           1 hrs |
| Create Column Id       | Feature | The ability to create a copy of a column with a specified id in column settings          |           3 hrs |
|                        |         | **Estimated Project Time**                                                               |       **4 hrs** |
|                        |         | **Estimated Completion Date**                                                            | **Jan 9, 2026** |

## In-Scope

For this project, being in-scope means the work is confined to developing and implementing the core elements essential to achieve the project's objective: standardizing client boards to a single version and enabling board restoration.

| Item                      | Capability / Asset | Description                                                                                  |
| :------------------------ | :----------------: | :------------------------------------------------------------------------------------------- |
| Monday App                |       Asset        | Installable monday app to name column ids                                                    |
| Copy Column with Named Id |     Capability     | Ability to use the column settings to create a copy of the column that has a named column id |
| Toggle Auto Delete        |     Capability     | A toggle setting to auto delete the old column                                               |

## Out Of Scope

For this project, being out of scope means that certain items, features, or activities are explicitly excluded from the work. These exclusions are categorized to clarify their nature:

- **Limitation ( Not possible )** - These are aspects that the current master board template or the staging process cannot handle.
- **Not Included ( Being left out of the project work/deliverables )** - These are tasks or features that could be done but are intentionally excluded from the current project's timeline, segmentation, and budget.

|        Item         | Capability / Asset | Description                                                                                                                                                                                                                                             |
| :-----------------: | :----------------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Unsupported Columns |     Limitation     | The only columns supported for this app include: <li> Person </li> <li>Date</li> <li> Numbers </li><li> Text </li><li> Email </li><li> Phone </li><li> Status </li><li> Dropdown </li><li> Link</li>All other columns are not supported by monday apps. |
|     Column Data     |    Not Included    | Column data will not be copied over to the new column                                                                                                                                                                                                   |
