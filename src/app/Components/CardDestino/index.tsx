import { Destinos } from "@/src/types/types"
import styles from "./Card.module.css"
import Link from "next/link"

type Props = {
    Destino: Destinos
}

const Card = ({ Destino }: Props) => {
    const { id, destino, imagem, descricao } = Destino;
    
    return (
        
        <div key={id} className={styles.card}>
            <Link href={`/destinos/${id}`}>
            <img 
                className={styles.card__destino} 
                src={imagem} 
                alt={`Destino ${destino}`} 
               
            />
            <div className={styles.card__info}>
                <h3 className={styles.card__title}>{destino}</h3>
                <p className={styles.card__description}>{descricao}</p>
            </div>
            </Link>
        </div>
    )
}

export default Card;