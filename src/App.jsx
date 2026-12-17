import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import HelloWorld from './components/HelloWorld.jsx'
import Header from './components/Header.jsx'
import Profile from './components/profile.jsx'
import ShoppingList from './components/ShoppingList.jsx'




function MyButton({count , onClick}) {
    return (
        <button onClick={onClick}>
            Clicked {count} times
        </button>
    );
}

function App() {
  const [count, setCount] = useState(0)

  function handleClick() {
    setCount(count+1);
  }

  return (
      <div className='App'>
          <Header />
          <Profile />
          <MyButton count={count} onClick={handleClick}/>
          <MyButton count={count} onClick={handleClick} />
          <ShoppingList />
          <HelloWorld hello="hi" world="react"/>
      </div>
  )
}

export default App
