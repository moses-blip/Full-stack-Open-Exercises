
const mongoose = require('mongoose')

if (process.argv.length < 3) {
  console.log('give password as argument')
  process.exit(1)
}

const password = process.argv[2]
const username = 'Moses_blip'

const url = `mongodb+srv://${username}:${encodeURIComponent(password)}@cluster0.fily2kw.mongodb.net/phonebook?retryWrites=true&w=majority`

mongoose.set('strictQuery', false)

const personSchema = new mongoose.Schema({
  name: String,
  number: String,
})

const Person = mongoose.model('Person', personSchema)

mongoose.connect(url, { family: 4 })
  .then(() => {
    if (process.argv.length === 5) {
      const person = new Person({
        name: process.argv[3],
        number: process.argv[4],
      })

      return person.save().then(() => {
        console.log(`added ${person.name} number ${person.number} to phonebook`)
      })
    }

    if (process.argv.length === 3) {
      return Person.find({}).then(persons => {
        console.log('phonebook:')
        persons.forEach(person => {
          console.log(`${person.name} ${person.number}`)
        })
      })
    }

    console.log('Please provide a name and number, or only the password to list entries.')
  })
  .catch(error => {
    console.error('MongoDB error:', error.message)
  })
  .finally(() => {
    mongoose.connection.close()
  })
