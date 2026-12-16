
import { useState, useEffect } from 'react'
import axios from 'axios'
import { Routes, Route, useNavigate, useParams, Link } from 'react-router-dom'
import KotiSivu from './pages/KotiSivu'
import YksiSivu from './pages/YksiSivu'
import KaikkiReseptit from './pages/KaikkiReseptit'
import Ruokablogi from './assets/Ruokablogi2.png'

const API_URL = import.meta.env.VITE_API_URL

// handleSearchSubmit <form onSubmit={handleSearchSubmit}>
// const SearchForm = ({ search, handleSearchChange }) => {
//   return (
//     <input
//       className='hakupalkki'
//       value={search}
//       onChange={handleSearchChange}
//       placeholder='Hae resepti nimellä...'
//     />
//   )
// }

const LoginForm = ({ handleLogin, username, password, handleUnChange, handlePwChange, setShowForm }) => {
  return (
    <form onSubmit={handleLogin}>
      <div className='lomake-kentta'>
        <label htmlFor='username'>Käyttäjänimi:</label>
        <input id='username'
          type='text'
          value={username}
          onChange={handleUnChange}
        />
      </div>

      <div className='lomake-kentta'>
        <label htmlFor='password'>Salasana:</label>
        <input
          id='password'
          type='password'
          value={password}
          onChange={handlePwChange}
        />
      </div>

      <button className='form-napit' type='submit'> Kirjaudu sisään </button>
      <button className='form-napit2' type='button' onClick={() =>
        setShowForm("register")}> Ei ole käyttäjää? Luo käyttäjä </button>
    </form>
  )
}

const SignupForm = ({ handleSignup, newUsername, newEmail, newPassword, handleNuChange, handleNeChange,
  handleNpChange, setShowForm }) => {
  return (
    <form onSubmit={handleSignup}>
      <div className='lomake-kentta'>
        <label htmlFor='new-username'>Nimi:</label>
        <input
          id='new-username'
          type='text'
          value={newUsername}
          onChange={handleNuChange}
        />
      </div>

      <div className='lomake-kentta'>
        <label htmlFor='new-email'>Sähköposti:</label>
        <input
          id='new-email'
          type='email'
          value={newEmail}
          onChange={handleNeChange}
        />
      </div>

      <div className='lomake-kentta'>
        <label htmlFor='new-password'>Salasana:</label>
        <input
          id='new-password'
          type='password'
          value={newPassword}
          onChange={handleNpChange}
        />
      </div>

      <button className='form-napit' type='submit'> Rekisteröidy </button>
      <button className='form-napit2' type='button' onClick={() =>
        setShowForm("login")}> Onko sinulla tili? Kirjaudu </button>
    </form>
  )
}

// const NewRecipeForm = ({ addRecipe, newTitle, newDescription, newIngredients, newInstructions, newImage,
//   handleTitleChange, handleDescriptionChange, handleIngredientsChange, handleInstructionChange,
//   handleImageChange
// }) => {
//   return (
//     <form onSubmit={addRecipe}>
//       <div>
//         Otsikko: <input value={newTitle} onChange={handleTitleChange} />
//       </div>
//       <div>
//         Kuvaus: <input value={newDescription} onChange={handleDescriptionChange} />
//       </div>
//       <div>
//         Ainekset: <input value={newIngredients} onChange={handleIngredientsChange} />
//       </div>
//       <div>
//         Ohjeet: <input value={newInstructions} onChange={handleIngredientsChange} />
//       </div>
//       <div>
//         Kuva: <input value={newImage} onChange={handleImageChange} />
//       </div>
//       <button type='submit'> Lisää </button>
//     </form>
//   )
// }

function App() {
  const [recipes, setRecipes] = useState([])
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)

  const isLogged = Boolean(user)

  const [showForm, setShowForm] = useState(null)
  const [errorMessage, setErrorMessage] = useState(null)

  const [selectedRecipe, setSelectedRecipe] = useState(null)

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const [newUsername, setNewUsername] = useState('')
  const [newEmail, setNewEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')

  const [search, setSearch] = useState('')

  // Haetaan tallennettu kirjautuminen
  useEffect(() => {
    const savedToken = localStorage.getItem('token')
    const savedUser = localStorage.getItem('user')

    if (savedToken && savedUser && savedUser !== "undefined") {
      try {
        setToken(savedToken)
        setUser(JSON.parse(savedUser))
      } catch (error) {
        console.error('Tallennetun käyttäjän lukeminen epäonnistui:', error)
        localStorage.removeItem('token')
        localStorage.removeItem('user')
      }
    }
  }, [])

  // Haetaan reseptit
  useEffect(() => {
    axios.get(`${API_URL}/recipes`)
      .then(response => {
        console.log(typeof response.data);
        console.log(response.data.slice(0, 100));
        setRecipes(response.data)
      })
      .catch(error => {
        console.error(
          'Reseptien haku epäonnistui:',
          error.response?.data || error.message
        )
      })
  }, [])

  // Kirjautuminen
  const handleLogin = (event) => {
    event.preventDefault()
    setErrorMessage(null)

    axios.post(`${API_URL}/login`, {
      username: username.trim(),
      password
    })
      .then(response => {
        localStorage.setItem('token', response.data.token)
        localStorage.setItem('user', JSON.stringify(response.data.user))

        setToken(response.data.token)
        setUser(response.data.user)

        setUsername('')
        setPassword('')
        setShowForm(null)
        setErrorMessage(null)
      })
      .catch(error => {
        const message = error.response?.data?.error

        if (message === 'Password missing') {
          setErrorMessage('Salasana puuttuu')
        } else if (message === 'Username missing') {
          setErrorMessage('Käyttäjänimi puuttuu')
        } else if (message === 'Invalid username or password') {
          setErrorMessage('Väärä käyttäjänimi tai salasana')
        } else {
          setErrorMessage('Kirjautuminen epäonnistui')
        }
      })
  }

  // Rekisteröityminen
  const handleSignup = (event) => {
    event.preventDefault()
    setErrorMessage(null)

    const signupObject = {
      username: newUsername,
      email: newEmail,
      password: newPassword
    }

    axios.post(`${API_URL}/register`, signupObject)
      .then(response => {
        localStorage.setItem('token', response.data.token)
        localStorage.setItem('user', JSON.stringify(response.data.user))

        setToken(response.data.token)
        setUser(response.data.user)

        setNewUsername('')
        setNewEmail('')
        setNewPassword('')
        setShowForm(null)
      })
      .catch(error => {
        setErrorMessage(
          error.response?.data?.error || 'Rekisteröityminen epäonnistui'
        )
      })
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    setToken(null)
    setUser(null)
    setShowForm(null)
  }

  const handleUnChange = (event) => setUsername(event.target.value)
  const handlePwChange = (event) => setPassword(event.target.value)

  const handleNuChange = (event) => setNewUsername(event.target.value)
  const handleNeChange = (event) => setNewEmail(event.target.value)
  const handleNpChange = (event) => setNewPassword(event.target.value)

  // const handleTitleChange = (event) => setNewTitle(event.target.value)
  // const handleDescriptionChange = (event) => setNewDescription(event.target.value)
  // const handleIngredientsChange = (event) => setNewIngredients(event.target.value)
  // const handleInstructionChange = (event) => setNewInstructions(event.target.value)
  // const handleImageChange = (event) => setNewImage(event.target.value)

  // const addRecipe = (event) => {
  //   event.preventDefault()
  //   const newRecipeObject = {
  //     title: newTitle, description: newDescription,
  //     ingredients: newIngredients, instructions: newInstructions, image_url: newImage
  //   }

  //   axios
  //     .post('http://localhost:3001/recipe', newRecipeObject)
  //     .then(response => {
  //       setRecipes(prev => [...prev, response.data])
  //       setNewTitle('')
  //       setNewDescription('')
  //       setNewIngredients('')
  //       setNewInstructions('')
  //       setNewImage('')
  //     })
  // }

  return (
    <div>

      <header className='ylapalkki'>
        <div className='logon-sijainti'>
          <div className='logo'>
            <Link to='/'>
              <img src={Ruokablogi} alt='blogi-logo' className='blogi-logo' />
            </Link>
          </div>
        </div>

        {errorMessage &&
          <p>{errorMessage}</p>
        }

        <div className='nappi-sijainti'>
          {!isLogged ? (
            <div className='napit'>
              <button className='ks-nappi' onClick={() => setShowForm("login")}>
                Kirjaudu sisään
              </button>
              <button className='re-nappi' onClick={() => setShowForm("register")}>
                Rekisteröidy
              </button>
            </div>
          ) : (
            user && (
              <div className='käyttäjä'>
                <h2> Tervetuloa {user.username} </h2>
                <button onClick={logout}>
                  Kirjaudu ulos
                </button>
              </div>
            )
          )}
        </div>
      </header>

      {/* <div className='uusi-resepti'>
        <p> Lisää uusi resepti </p>
        <button className='resepti-nappi'
          onClick={() => setShowRecipeForm(!showRecipeForm)}>
          +
        </button>
      </div> */}

      {!isLogged && showForm && (
        <div className='modal-overlay' onClick={() => setShowForm(null)}>
          <div className='modal' onClick={(event) => event.stopPropagation()}>

            <div className='modal-header'>
              <h2>
                {showForm === "login" ? "Kirjaudu sisään" : "Rekisteröidy"}
              </h2>

              <button className='x-nappi' onClick={() => setShowForm(null)}>
                X
              </button>
            </div>

            <div className="sydan-viiva">
              <span></span>
              <span className="sydan">♡</span>
              <span></span>
            </div>

            {showForm === "login" && (
              <div className='kirjautuminen'>
                <LoginForm
                  setShowForm={setShowForm}
                  handleLogin={handleLogin}
                  username={username}
                  password={password}
                  handleUnChange={handleUnChange}
                  handlePwChange={handlePwChange}
                />
              </div>
            )}

            {showForm === "register" && (
              <div className='rekisteröityminen'>
                <SignupForm
                  setShowForm={setShowForm}
                  handleSignup={handleSignup}
                  newUsername={newUsername}
                  newEmail={newEmail}
                  newPassword={newPassword}
                  handleNuChange={handleNuChange}
                  handleNeChange={handleNeChange}
                  handleNpChange={handleNpChange}
                />
              </div>
            )}
          </div>
        </div>
      )}

      <Routes>
        <Route
          path='/'
          element={
            <KotiSivu
              recipes={recipes}
              setRecipes={setRecipes}
              user={user}
              isLogged={isLogged}
              token={token}
            />
          }
        />

        <Route
          path='/recipe/:id'
          element={
            <YksiSivu
              recipes={recipes}
              user={user}
              token={token}
            />
          }
        />

        <Route
          path='/recipes'
          element={
            <KaikkiReseptit
              recipes={recipes}
            />
          }
        />

      </Routes>

    </div>
  )
}

export default App
