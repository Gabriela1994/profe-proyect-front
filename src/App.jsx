import { useState } from 'react'
import { Pony } from './models/Pony.js'
import Scene from './components/Scene/Scene.jsx'
import PonyScene from './components/Pony/PonyScene.jsx'
import './styles/app.css'

const colorFields = [
  ['body', 'Carrocería'],
  ['interior', 'Interior'],
  ['windows', 'Cristales'],
  ['ground', 'Base'],
]

export default function App() {
  const [ponies, setPonies] = useState(() => [
    new Pony({ name: 'Pony gris 1', position: [0, 0, 0] }),
  ])

  function createPony() {
    setPonies((currentPonies) => [
      ...currentPonies,
      new Pony({
        name: `Pony gris ${currentPonies.length + 1}`,
        position: [currentPonies.length * 3.2, 0, 0],
      }),
    ])
  }

  function updatePonyColor(id, part, color) {
    setPonies((currentPonies) => currentPonies.map((pony) => (
      pony.id === id ? pony.withColor(part, color) : pony
    )))
  }

  function removePony(id) {
    setPonies((currentPonies) => currentPonies.filter((pony) => pony.id !== id))
  }

  return (
    <main className="app">
      <header className="app__header">
        <p className="app__eyebrow">React + Three.js</p>
        <h1>Introducción a programación orientada a objetos</h1>
      </header>
      <section className="app__section">
        <h2>Autos</h2>
        <p className="app__description">
          <code>Pony</code> es la clase. Cada tarjeta de abajo es una instancia de clase creada con <code>new Pony(...)</code>.
        </p>
        <button className="create-button" type="button" onClick={createPony}>Crear pony gris</button>
        <div className="pony-instances" aria-label="Instancias de pony">
          {ponies.map((pony) => (
            <article className="pony-instance" key={pony.id}>
              <div className="pony-instance__heading">
                <h3>{pony.name}</h3>
                <button type="button" onClick={() => removePony(pony.id)} disabled={ponies.length === 1}>
                  Eliminar
                </button>
              </div>
              <div className="color-controls" aria-label={`Colores de ${pony.name}`}>
                {colorFields.map(([part, label]) => (
                  <label key={part}>
                    {label}
                    <input type="color" value={pony.colors[part]} onChange={(event) => updatePonyColor(pony.id, part, event.target.value)} />
                    <output>{pony.colors[part]}</output>
                  </label>
                ))}
              </div>
            </article>
          ))}
        </div>
        <PonyScene ponies={ponies} />
      </section>
    </main>
  )
}
