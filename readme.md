
# Expense Tracker CLI

A command-line interface to manage your expenses effortlessly!

## Features

*   **Add** new expenses with amount and description.
*   **List** all your recorded expenses.
*   Get a **summary** of your spending.
*   **Update** existing expense details.
*   **Delete** expenses you no longer need.
*   **Export** your expenses to a CSV file.

## Usage

Here are the commands you can use:

*   **Add an expense:**
    ```bash
    node app add -a <amount> -d <description>
    ```
    _Example:_ `node app add -a 50.00 -d "Groceries"`

*   **List all expenses:**
    ```bash
    node app list
    ```

*   **Show expense summary:**
    ```bash
    node app summary
    ```

*   **Update an expense:**
    ```bash
    node app update --id <id> [-a <amount>] [-d <description>]
    ```
    _Example:_ `node app update --id 123 -a 45.50`

*   **Delete an expense:**
    ```bash
    node app delete --id <id>
    ```
    _Example:_ `node app delete --id 456`

*   **Export expenses to CSV:**
    ```bash
    node app export
    ```
## Note 
- Project is a part of [roadmap.sh backend Projects](https://roadmap.sh/projects/expense-tracker)
