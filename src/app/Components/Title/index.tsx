import styles from "./Title.module.css"

type Titulo={
    titulo:string
}

const Titulo=({titulo}:Titulo)=>{
    return(
        <h2 className={styles.title}>{titulo}</h2>
    )

}

export default Titulo;