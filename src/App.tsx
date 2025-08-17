import { useState } from 'react'
import './App.css'
import CardCanvas, { type CardElement } from './components/CardCanvas'
import Properties from './components/Properties'
import Sidebar from './components/Sidebar'

function App() {
  const [bg, setBg] = useState<string>("#ffffff");
  const [elements, setElements] = useState<CardElement[]>([
    { id: 'title', type: 'text', x: 24, y: 24, text: 'Professional Card', fontSize: 28, fill: '#111827' },
  ]);
  const [selected, setSelected] = useState<string | null>(null);

  const upsert = (update: CardElement) => {
    setElements((prev) => prev.map((e) => (e.id === update.id ? update : e)));
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b bg-white">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-semibold">Card Maker</h1>
          <a className="text-sm text-gray-500 hover:text-gray-700" href="https://konvajs.org/" target="_blank" rel="noreferrer">Konva Docs</a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 flex gap-6">
        <Sidebar
          bg={bg}
          onBgChange={setBg}
          onAdd={(el) => setElements((prev) => [...prev, el])}
        />

        <div className="flex-1 space-y-4">
          <CardCanvas
            size={{ width: 600, height: 350 }}
            background={bg}
            elements={elements}
            selectedId={selected}
            onSelect={setSelected}
            onChange={upsert}
          />
          <Properties
            selected={elements.find((e) => e.id === selected) ?? null}
            onChange={upsert}
            onDelete={(id) => {
              setElements((prev) => prev.filter((e) => e.id !== id));
              if (selected === id) setSelected(null);
            }}
          />
        </div>
      </main>
    </div>
  )
}

export default App
