import { useState } from 'react';
import { Lock, Unlock, RotateCw } from 'lucide-react';

function App() {
  const [message, setMessage] = useState('');
  const [shift, setShift] = useState(3);
  const [result, setResult] = useState('');
  const [mode, setMode] = useState('encrypt');

  const caesarCipher = (text, shiftValue, isEncrypt) => {
    const shift = isEncrypt ? shiftValue : -shiftValue;
    return text
      .split('')
      .map(char => {
        if (char.match(/[a-z]/i)) {
          const code = char.charCodeAt(0);
          const isUpperCase = code >= 65 && code <= 90;
          const base = isUpperCase ? 65 : 97;
          return String.fromCharCode(((code - base + shift + 26) % 26) + base);
        }
        return char;
      })
      .join('');
  };

  const handleProcess = () => {
    const processed = caesarCipher(message, shift, mode === 'encrypt');
    setResult(processed);
  };

  const handleReset = () => {
    setMessage('');
    setShift(3);
    setResult('');
  };

  return (
    <div className="min-h-screen bg-black p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-green-500 mb-2 font-mono">CAESAR CIPHER</h1>
          <p className="text-green-400 font-mono">// Encrypt and decrypt messages using the classic Caesar Cipher algorithm</p>
        </div>

        <div className="bg-black rounded-lg shadow-2xl p-8 border-2 border-green-500">
          {/* Mode Selection */}
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setMode('encrypt')}
              className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 font-mono ${
                mode === 'encrypt'
                  ? 'bg-green-500 text-black shadow-lg shadow-green-500/50'
                  : 'bg-gray-900 text-green-500 border border-green-500 hover:bg-gray-800'
              }`}
            >
              <Lock size={20} />
              ENCRYPT
            </button>
            <button
              onClick={() => setMode('decrypt')}
              className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 font-mono ${
                mode === 'decrypt'
                  ? 'bg-green-500 text-black shadow-lg shadow-green-500/50'
                  : 'bg-gray-900 text-green-500 border border-green-500 hover:bg-gray-800'
              }`}
            >
              <Unlock size={20} />
              DECRYPT
            </button>
          </div>

          {/* Input Message */}
          <div className="mb-6">
            <label className="block text-green-500 font-semibold mb-2 font-mono">
              [MESSAGE]
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="> Enter your message here..."
              className="w-full bg-black text-green-400 border-2 border-green-500 rounded-lg p-4 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-green-700 font-mono"
            />
          </div>

          {/* Shift Value */}
          <div className="mb-6">
            <label className="block text-green-500 font-semibold mb-2 font-mono">
              [SHIFT VALUE]: <span className="text-green-400 text-xl">{shift}</span>
            </label>
            <input
              type="range"
              min="1"
              max="25"
              value={shift}
              onChange={(e) => setShift(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-900 rounded-lg appearance-none cursor-pointer accent-green-500"
            />
            <div className="flex justify-between text-xs text-green-700 mt-1 font-mono">
              <span>1</span>
              <span>25</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mb-6">
            <button
              onClick={handleProcess}
              className="flex-1 bg-green-500 text-black py-3 px-6 rounded-lg font-semibold hover:bg-green-400 transition-all shadow-lg shadow-green-500/50 font-mono"
            >
              {mode === 'encrypt' ? '[ ENCRYPT ]' : '[ DECRYPT ]'}
            </button>
            <button
              onClick={handleReset}
              className="bg-gray-900 text-green-500 border-2 border-green-500 py-3 px-6 rounded-lg font-semibold hover:bg-gray-800 transition-all flex items-center gap-2 font-mono"
            >
              <RotateCw size={20} />
              [ RESET ]
            </button>
          </div>

          {/* Result */}
          {result && (
            <div className="bg-black rounded-lg p-4 border-2 border-green-500 shadow-lg shadow-green-500/30">
              <label className="block text-green-500 font-semibold mb-2 font-mono">
                [OUTPUT]:
              </label>
              <p className="text-green-400 text-lg font-mono break-words">{result}</p>
            </div>
          )}
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-black rounded-lg p-6 border-2 border-green-500/50 shadow-lg">
          <h3 className="text-green-500 font-semibold mb-2 font-mono">// HOW IT WORKS:</h3>
          <p className="text-green-400 text-sm leading-relaxed font-mono">
            The Caesar Cipher shifts each letter in your message by a fixed number of positions in the alphabet. 
            For example, with a shift of 3, 'A' becomes 'D', 'B' becomes 'E', and so on. Non-alphabetic characters remain unchanged.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;