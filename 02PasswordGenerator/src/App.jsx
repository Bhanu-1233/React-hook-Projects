
import { useState,useEffect,useRef,useCallback } from 'react'

function App() {
  

  const [length, setLength] = useState(8)
  const [isNumberIncluded, setNumberIncluded] = useState(false)
  const [isSymbolIncluded, setSymbolIncluded] = useState(false) 
  const [password, setPassword] = useState("")


  const passwordRef = useRef(null)

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  },[password])

  const generatePassword = useCallback(() => {
       let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
       let pass = ""

      if (isNumberIncluded) str += "0123456789"

      if (isSymbolIncluded) str += "!@#$%^&*-_+=[]{}~`"

       for (let i=1; i<=length; i++) {
       let char =  Math.floor(Math.random() * str.length + 1)
        pass += str.charAt(char)
       }
       setPassword(pass)
     },[length,isNumberIncluded,isSymbolIncluded,setPassword])
  

  useEffect(() => {
    generatePassword()
  },[length,isNumberIncluded,isSymbolIncluded,generatePassword])

  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-olive-700">
         <h1 className='text-3xl text-white font-bold'>Password Generator</h1>
             <div className="flex shadow rounded-lg overflow-hidden mb-4">
                <input type ="text"
                className='outline-none w-full px-3 py-1'
                placeholder='Generate Password'
                value={password}
                readOnly
                ref = {passwordRef}
                />
                <button className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'
                onClick={copyPasswordToClipboard}>
                  Copy
                </button>
             </div>
             <div className='flex text-sm gap-x-2'>
             <div className="flex items-center gap-x-1">
              <input type= "range"
              className='cursor-pointer'
              min = "8"
              max = "20"
              value = {length}
              onChange = {(e) => setLength(e.target.value)}
              />
              <label className='text-white text-sm'>Length: {password.length}</label>
             </div>
             <div className="outline-none flex items-center px-4 py-1 rounded-full text-white shadow-lg">
              <input type= "checkbox"
              defaultChecked ={isNumberIncluded}
              id="numberInput"
              onChange = {(e) => setNumberIncluded(e.target.checked)}
              />
              <label htmlFor='numberInput'>Numbers</label>
             </div>
             <div className="outline-none flex items-center px-4 py-1 rounded-full text-white shadow-lg">
              <input type= "checkbox"
              className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
              onChange = {(e) => setSymbolIncluded(e.target.checked)}
              />
              <label className='text-white text-sm'>Symbols</label>
              </div>
              </div>
         </div>
          
  
    </>
  )

}
export default App
