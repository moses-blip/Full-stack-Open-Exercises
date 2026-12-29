require('dotenv').config()

const mongoose = require('mongoose')

const url = process.env.MONGODB_URI

if (!url) {
  console.log('MONGODB_URI is not defined')
  process.exit(1)
}

mongoose.set('strictQuery', false)

const personSchema = new mongoose.Schema({
  name: String,
  number: String,
})

const Person = mongoose.model('Person', personSchema)

mongoose.connect(url, { family: 4 })
  .then(() => {
    if (process.argv.length === 4) {
      const person = new Person({
        name: process.argv[2],
        number: process.argv[3],
      })

      return person.save().then(() => {
        console.log(`added ${person.name} number ${person.number} to phonebook`)
      })
    }

    if (process.argv.length === 2) {
      return Person.find({}).then(persons => {
        console.log('phonebook:')
        persons.forEach(person => {
          console.log(`${person.name} ${person.number}`)
        })
      })
    }
  })
  .catch(error => {
    console.error('MongoDB error:', error.message)
  })
  .finally(() => {
    mongoose.connection.close()
  })