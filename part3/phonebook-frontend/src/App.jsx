
import { useState, useEffect } from 'react'
import personsService from './services/persons'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [search, setSearch] = useState('')
  const [notification, setNotification] = useState(null)

  useEffect(() => {
    personsService
      .getAll()
      .then(initialPersons => {
        setPersons(initialPersons)
      })
      .catch(error => {
        console.error('Could not fetch contacts:', error)
        showNotification('Could not connect to the server', 'error')
      })
  }, [])

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type })

    setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  const addPerson = (event) => {
    event.preventDefault()

    const existingPerson = persons.find(
      person => person.name.toLowerCase() === newName.trim().toLowerCase()
    )

    const personObject = {
      name: newName.trim(),
      number: newNumber.trim()
    }

    if (existingPerson) {
      const confirmUpdate = window.confirm(
        `${existingPerson.name} is already in the phonebook. Replace the old number?`
      )

      if (!confirmUpdate) {
        return
      }

      personsService
        .update(existingPerson.id, personObject)
        .then(returnedPerson => {
          setPersons(persons.map(person =>
            person.id === existingPerson.id ? returnedPerson : person
          ))
          setNewName('')
          setNewNumber('')
          showNotification(`Updated ${returnedPerson.name}`)
        })
        .catch(error => {
          const message = error.response?.data?.error || 'Could not update contact'
          showNotification(message, 'error')
        })

      return
    }

    personsService
      .create(personObject)
      .then(returnedPerson => {
        setPersons(persons.concat(returnedPerson))
        setNewName('')
        setNewNumber('')
        showNotification(`Added ${returnedPerson.name}`)
      })
      .catch(error => {
        const message = error.response?.data?.error || 'Could not add contact'
        showNotification(message, 'error')
      })
  }

  const deletePerson = (person) => {
    const confirmDelete = window.confirm(
      `Delete ${person.name}?`
    )

    if (!confirmDelete) {
      return
    }

    personsService
      .remove(person.id)
      .then(() => {
        setPersons(persons.filter(p => p.id !== person.id))
        showNotification(`Deleted ${person.name}`)
      })
      .catch(() => {
        showNotification(`Could not delete ${person.name}`, 'error')
      })
  }

  const filteredPersons = persons.filter(person =>
    person.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="container">
      <h1>Phonebook</h1>

      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
        </div>
      )}

      <h2>Search contacts</h2>

      <input
        value={search}
        onChange={event => setSearch(event.target.value)}
        placeholder="Search by name..."
      />

      <h2>Add a new contact</h2>

      <form onSubmit={addPerson}>
        <div>
          Name:
          <input
            value={newName}
            onChange={event => setNewName(event.target.value)}
            required
          />
        </div>

        <div>
          Number:
          <input
            value={newNumber}
            onChange={event => setNewNumber(event.target.value)}
            required
          />
        </div>

        <button type="submit">Add</button>
      </form>

      <h2>Numbers</h2>

      <ul className="contact-list">
        {filteredPersons.map(person => (
          <li key={person.id}>
            <span>
              {person.name} — {person.number}
            </span>

            <button onClick={() => deletePerson(person)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      <p>Total contacts: {persons.length}</p>
    </div>
  )
}

export default App
