// // Javascript

// const multiply = (a, b) => a*b;

// const greet = (name) => `Hello, ${name}!`

// const isEven = (n) => n % 2 === 0

// console.log(multiply(3, 5))
// console.log(greet("Alice"))
// console.log(isEven(4))
// console.log(isEven(7))

// // Destructing arrays

// const product = { title: "Running Shoes", price: 89.99, inStock: true }
// const sizes = [38, 39, 40, 41, 42]

// // 1. Destructure title and price from product
// const { title, price} = product

// // 2. Destructure just the first two sizes from the array

// const [firstSize, secondSize] = sizes

// console.log(title, price)
// console.log(firstSize, secondSize)

// Spread and Rest

// const defaults = { theme: "dark", language: "en", fontSize: 14 }
// const userPrefs = { language: "es", fontSize: 18 }

// // Merge them - user{refs should override defaults
// const settings = { ...defaults, ...userPrefs }
// console.log(settings)

// Promises & async/await

// const fetchUser = () => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve({ name: "Alice", age: 30 })
//         }, 1000)
//     })
// }

// const getUser = async () => {
//     const user = await fetchUser()
//     console.log(user)
// }

// getUser()

// Fetch API

// const getGithubUser = async () => {
//     try {
//         const response = await fetch("https://api.github.com/users/ElyronClark")
//         const data = await response.json()
//         console.log(data.name)
//         console.log(data.public_repos)
//     } catch (error) {
//         console.log("Something went wrong:", error)
//     }
// }

// getGithubUser()