const { program } = require('commander');
const controllers = require('./controllers.js')

program
  .command('add')
  .description('Add a new expense')
  .requiredOption('-a,--amount <amount>', 'Expense amount')
  .requiredOption('-d,--description <description>', 'Expense description')
  .action((options) => {
    controllers.addExpense(options.description, options.amount)
  });

program
  .command('list')
  .description('List all expenses')
  .action(() => {
    controllers.listAllExpenses()
  });

program
  .command('summary')
  .description('Show summary of expenses')
  .action(() => {
    controllers.listSammaryOfAllExpenses();
  });

program
  .command('update')
  .description('Update an expense')
  .requiredOption('--id <id>', 'Expense ID')
  .option('-a, --amount <amount>', 'Expense amount')
  .option('-d, --description <description>', 'Expense description')
  .action((options) => {
    controllers.updateExpense(options.id, options.description, options.amount);
  });
program
  .command('delete')
  .description('Delete an expense')
  .requiredOption('--id <id>', 'Expense ID')
  .action((options) => {
    controllers.deleteExpense(options.id);
    console.log('# Expense deleted successfully');
  });
program
  .command('export')
  .description('Export to CSV file')
  .action(() => {
    controllers.exportToCSV();
  })

program.parse(process.argv);


