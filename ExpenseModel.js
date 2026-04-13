
class Expense {
  constructor(id, description, ammount) {
    this.id = id;
    this.description = description;
    this.ammount = ammount;
    this.createdat = new Date().toISOString();
    this.updatedat = new Date().toISOString();
  }
}

module.exports = Expense
