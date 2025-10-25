import React, { useCallback, useEffect, useRef, useState } from "react";

function PasswordGenrator() {
  const [length, setLength] = useState(8);
  const [numbers, setNumbers] = useState(false);
  const [specchar, setSpecchar] = useState(false);
  const [password, setpassword] = useState("");

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numbers) str += "0123456789";
    if (specchar) str += "!@#$%^&*()_+~`|}{[]:;?><,./-=";
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setpassword(pass);
  }, [length, numbers, specchar, setpassword]);
  const passwordRef = useRef(null);

  const copytoclipboard = useCallback(() => {
    passwordRef.current.select();
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numbers, specchar, passwordGenerator]);
  return (
    <>
      <div className="bg-black min-h-screen flex flex-col items-center justify-center">
        <div className="m-5 p-8  border-2 border-gray-300 rounded-lg shadow-lg ">
          <h1 className="text-4xl text-white text-center font-bold">
            Password Genrator
          </h1>

          <div className="flex mt-5">
            <input
              type="text"
              placeholder="Password"
              className="bg-white text-black font-semibold w-full p-1"
              value={password}
              ref={passwordRef}
            />
            <button
              className="bg-blue-950 h-full text-white font-bold p-2"
              onClick={copytoclipboard}
            >
              Copy
            </button>
          </div>

          <div className="mt-5 gap-3.5 flex flex-row items-center justify-center">
            <input
              type="range"
              min={6}
              max={100}
              className="cursor-pointer"
              value={length}
              onChange={(e) => setLength(e.target.value)}
            />
            <label className="text-white">Label : {length}</label>
            <input
              type="checkbox"
              className="items-center"
              onChange={() => {
                setNumbers((prev) => !prev);
              }}
            />
            <label className="text-white">Numbers</label>
            <input
              type="checkbox"
              className="cursor-pointer"
              onChange={() => {
                setSpecchar((prev) => !prev);
              }}
            />
            <label className="text-white">Spec Char</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default PasswordGenrator;
