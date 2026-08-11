
const fs = require('fs');
const data = require('../data/portfolio-generated.json');
const categories = new Set(data.map(i => i.category));
console.log(Array.from(categories).sort().join('\n'));
