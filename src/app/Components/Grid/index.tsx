import { Destinos } from "@/src/types/types"
import Card from "../CardDestino";
import styles from "./Grid.module.css"

type Props={
    destinos:Destinos[];
}


const Grid =({destinos}:Props)=>{
    return(
        <section className={styles.grid}>
            {destinos.map(destino=><Card key={destino.id} Destino={destino}/>)}
        </section>
    )
}

export default Grid;