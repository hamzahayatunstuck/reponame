class CartItem {
    constructor(name, price, qty = 1) {
      this.name = name;
      this.price = price;
      this.qty = qty;
    }
  
    // Arrow function as a class field — `this` always points to the instance.
    getTotal = () => this.price * this.qty;
  }
  