const deliveries = [];
let nextId = 1;
module.exports = {deliveries, nextId: () => nextId++ };