export const DEFAULT_PONY_COLORS = {
  body: '#7d8188',
  interior: '#2f3237',
  windows: '#222833',
  ground: '#34353b',
}

// Una clase es la plantilla. Cada `new Pony(...)` crea una instancia independiente.
export class Pony {
  constructor({ id = crypto.randomUUID(), name = 'Pony', position = [0, 0, 0], colors = {} } = {}) {
    this.id = id
    this.name = name
    this.position = position
    this.colors = { ...DEFAULT_PONY_COLORS, ...colors }
  }

  // Devuelve una nueva instancia con un color actualizado, sin modificar la anterior.
  withColor(part, color) {
    return new Pony({
      id: this.id,
      name: this.name,
      position: this.position,
      colors: { ...this.colors, [part]: color },
    })
  }
}
