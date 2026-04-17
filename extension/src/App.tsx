import { useState } from 'react';

function App() {
  const [color, setColor] = useState('#646cff');

  const changeBackgroundColor = async () => {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.scripting.executeScript({
      target: { tabId: tab.id! },
      args: [color],
      func: (selectedColor: string) => {
        document.body.style.backgroundColor = selectedColor;
      },
    });
  };

  return (
    <div className="w-64 p-4 bg-gray-900 text-white flex flex-col items-center gap-4">
      <h1 className="text-xl font-bold">Color Picker</h1>

      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
        className="w-16 h-16 cursor-pointer border-none bg-transparent"
      />

      <button
        onClick={changeBackgroundColor}
        className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg transition-colors font-semibold"
      >
        Change Background
      </button>
    </div>
  );
}

export default App;
