import { Destinos } from "@/src/types/types"
import styles from "./Card.module.css"

type Props = {
    Destino: Destinos
}

const Card = ({ Destino }: Props) => {
    const { id, destino, imagem, descricao } = Destino;
    
    return (
        /* Mantido a sua key={id} exatamente como você queria */
        <div key={id} className={styles.card}>
            <img 
                className={styles.card__destino} 
                src={imagem} 
                alt={`Destino ${destino}`} 
                // Tiramos as propriedades fixas daqui para o CSS controlar o tamanho sem bugar
            />
            <div className={styles.card__info}>
                <h3 className={styles.card__title}>{destino}</h3>
                <p className={styles.card__description}>{descricao}</p>
            </div>
        </div>
    )
}

export default Card;