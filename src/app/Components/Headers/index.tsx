import Link from "next/link";
import styles from "./Headers.module.css"; 

const Header = () => {
    return (
        <header className={styles.header}>
            <div className={styles.header__container}> 
                <h1 className={styles.header__logo}>
                    <Link href="/">DestLista</Link>
                </h1>
                <nav className={styles.header__nav}>
                    <Link href="/">Inicio</Link>
                    <Link href="/destinos/em-alta">Em alta</Link>
                    <Link href="/destinos/populares">Populares</Link>
                    <Link href="/destinos/luxuosos">Luxuosos</Link>
                    <Link href="/destinos/economicos">Econômicos</Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;