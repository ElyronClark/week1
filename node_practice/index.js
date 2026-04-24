const axios = require('axios')

const name = process.argv[2]
const uppercase = process.argv[3] === '--uppercase'

if (!name) {
    console.log('Please provide a name: node index.js --name Alice')
    process.exit(1)
}

const greeting = `Hello, ${uppercase ? name.toUpperCase() : name}!`
console.log(greeting)