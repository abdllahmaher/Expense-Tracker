const fs = require('fs');
const { json2csv } = require('json-2-csv');
const Expense = require('./ExpenseModel');
const { log } = require('console');

//Helper
const readData = () => {
  try {
    if (!fs.existsSync('./data.json')) {
      fs.writeFileSync('./data.json', JSON.stringify([], null, 2));
      return [];
    }
    const data = fs.readFileSync('./data.json', 'utf8');
    return JSON.parse(data)
  }
  catch (err) {
    console.log('⁉️Error reading file: ', err)
    return []
  }
}

const writeData = (data) => {
  try {
    fs.writeFileSync('./data.json', JSON.stringify(data, null, 2), 'utf8');
  }
  catch (err) {
    console.log('⁉️Error writing to file: ', err)
  }
}


const addExpense = (description, ammount) => {
  const data = readData();
  const id = (data.length > 0) ? Math.max(...data.map(i => i.id)) + 1 : 1;
  const newExpence = new Expense(id, description, ammount)
  data.push(newExpence);
  writeData(data);
  console.log(`✅ Added Successfully`)
}

const deleteExpense = (id) => {
  try {
    const Id = parseInt(id);
    const data = readData();
    const initialExpensesLength = data.length
    const UpdatedExpenses = data.filter(i => i.id != Id)
    if (UpdatedExpenses.length == initialExpensesLength) {
      console.log(`⁉️ Expense with ${Id} does not exest`)
      return false
    }
    writeData(UpdatedExpenses)
    console.log(`🗑️ Expense ${Id} deletes successfully`)
  }
  catch (err) {
    console.log('⁉️Error Deleting : ', err)
  }
}

const updateExpense = (id, description, ammount) => {
  try {
    const data = readData();
    const Id = parseInt(id);
    const Expense = data.find(i => i.id == Id);
    if (!Expense) {
      console.log(`⁉️No Expense with Id= ${Id}`)
      return false
    }
    Expense.description = description || Expense.description;
    Expense.ammount = ammount || Expense.ammount;
    this.updatedat = new Date().toISOString();
    writeData(data)
    console.log('✔️Updated successfully')
  } catch (err) {
    console.log(`⁉️Error Updating:`, err)
  }
}

const listAllExpenses = () => {
  const data = readData()
  const sumOfAmounts = data.reduce((sum, ex) => sum + parseInt(ex.ammount), 0);
  console.table(data)
  console.log(`Total expenses: $${sumOfAmounts}\n`);
}

const listSammaryOfAllExpenses = () => {
  const data = readData();
  const sumOfAmounts = data.reduce((sum, ex) => sum + parseInt(ex.ammount), 0);
  console.log(`Total expenses: $${sumOfAmounts}\n`);
}

const exportToCSV = () => {
  const data = readData();
  const csv = json2csv(data);
  fs.writeFileSync('./data.csv', csv, 'utf8')
  console.log(`CSV File created at: ${process.cwd()}`)
}

module.exports = {
  addExpense,
  deleteExpense,
  updateExpense,
  listAllExpenses,
  listSammaryOfAllExpenses,
  exportToCSV
}
