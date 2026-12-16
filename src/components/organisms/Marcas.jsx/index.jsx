import './Marcas.css'
import { Link } from 'react-router-dom'

import ls2 from '../../../assets/ls2.jpg'
import norisk from '../../../assets/norisk.jpg'
import helmets from '../../../assets/MT-Helmets.jpg'
import kyt from '../../../assets/kyt.jpg'
import axxis from '../../../assets/axxis.jpg'
import peels from '../../../assets/peels.jpg'
import bieffe from '../../../assets/bieffe.jpg'
import proTork from '../../../assets/pro-tork.jpg'
import taurus from '../../../assets/taurus.jpg'
import ebf from '../../../assets/ebf.jpg'
import origine from '../../../assets/origine.jpg'
import shark from '../../../assets/shark.jpg'
import hjc from '../../../assets/hjc.jpg'
import agv from '../../../assets/agv.jpg'
import nolan from '../../../assets/nolan.jpg'
import airoh from '../../../assets/airoh.jpg'

import { useState } from 'react'

const marcas = [
    { nome: 'LS2', imagem: ls2 },
    { nome: 'Norisk', imagem: norisk },
    { nome: 'MT Helmets', imagem: helmets },
    { nome: 'KYT', imagem: kyt },
    { nome: 'Axxis', imagem: axxis },
    { nome: 'Peels', imagem: peels },
    { nome: 'Bieffe', imagem: bieffe },
    { nome: 'Pro Tork', imagem: proTork },
    { nome: 'Taurus', imagem: taurus },
    { nome: 'EBF', imagem: ebf },
    { nome: 'Origine', imagem: origine },
    { nome: 'Shark', imagem: shark },
    { nome: 'HJC', imagem: hjc },
    { nome: 'AGV', imagem: agv },
    { nome: 'Nolan', imagem: nolan },
    { nome: 'Airoh', imagem: airoh }
]


const Marcas = () => {
    const [indice, setIndice] = useState(0)

    const quantidade = 5

    const proximo = () => {
        setIndice((indice + quantidade) % marcas.length)
    }

    const anterior = () => {
        setIndice((indice - quantidade + marcas.length) % marcas.length)
    }

    const marcasVisiveis = Array.from(
        { length: quantidade },
        (_, i) => marcas[(indice + i) % marcas.length]
    )

    return (
        <section className="marcas">
            <h2>NOSSAS MARCAS</h2>

            <div className="marcas-container">

                <button className="marca-btn" onClick={anterior}>
                    ❮
                </button>

                
            <div className="marcas-lista" key={indice}>
                {marcasVisiveis.map((marca) => (
                    <Link
                        to={`/marcas/${marca.nome.toLowerCase().replace(/\s+/g, '-')}`}
                        className="marca-item"
                        key={marca.nome}
                    >
                        <img src={marca.imagem} alt={marca.nome} />
                    </Link>
                ))}
            </div>

                <button className="marca-btn" onClick={proximo}>
                    ❯
                </button>

            </div>
        </section>
    )
}

export default Marcas
