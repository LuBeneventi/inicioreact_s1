import { Stack } from "react-bootstrap"
import Button from 'react-bootstrap/Button';

const nombre = "Wacoldo"
let apellido = "Soto"
const numero = 5

const direcciones = {
    "Calle": "Calle falsa",
    "Numero": 4578,
    "Comuna": "Concepción"
}

const movies: string[] = ["Lord of the Ring", "StarWars", "Harry Potter", "Toy Story"]

const isHabilitado = true

export function Home() {
    return (
        <>
            <div style={{
                padding: 15,
                textAlign: "center",
                backgroundColor: "teal",
                fontFamily: "verdana",
                color: "white"
            }}>
                <h1>
                    Ejemplo con React
                </h1>
                <p>
                    User React es la cumbia...
                </p>
            </div>
            <div>
                <h3>
                    Datos Personales
                </h3>
                <p>Nombre Completo: {nombre + ' ' + apellido}</p>
                <p>Edad: {numero + 3}</p>
                <p>Dirección: {direcciones.Calle + ' ' + direcciones.Numero + ', ' + direcciones.Comuna}</p>
                <p>Habilitado: {isHabilitado ? 'ACTIVO' : 'DESACTIVADO'}</p>
            </div>
            <div>
                <p>{movies.join(', ')}</p>
            </div>
            <div>
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="success">Success</Button>
                <Button variant="warning">Warning</Button>
                <Button variant="danger">Danger</Button>
                <Button variant="info">Info</Button>
                <Button variant="light">Light</Button>
                <Button variant="dark">Dark</Button>
                <Button variant="link">Link</Button>
                <Stack gap={3}>
                    <div className="p-2">First item</div>
                    <div className="p-2">Second item</div>
                    <div className="p-2">Third item</div>
                </Stack>
            </div>
        </>

    )
}