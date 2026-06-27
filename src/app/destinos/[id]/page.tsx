import Link from "next/link";
import { notFound } from "next/navigation";
import  styles from "./detalhes.module.css";
import { destinos_turisticos } from "@/src/lib/destinos";

type Props={
    params:Promise<{
        id:string
    }
    >
}

const Detalhes =async ({params}:Props)=>{
    const {id}= await params;
    const details = destinos_turisticos.find(destino=>destino.id===Number(id));

    if(!details){
        return notFound();
    }
    const {destino,imagem,descricao} =details;
    return(
        <div className={styles.detalhes}>
            <div className={styles.detalhes__container}>
                <Link className={styles.detalhes__voltar} href="/" >Voltar</Link>
                <section>
                    <figure>
                        <img className={styles.detalhes__image} src={imagem} alt={`Destino ${destino}`}/>
                    </figure>
                    <article className={styles.detalhes__info}>
                        <h2>{destino}</h2>
                        <p>{descricao}</p>
                    </article>
                </section>
            </div>
        </div>
    )
}


export default Detalhes;
