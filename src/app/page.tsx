import Image from "next/image";
import Title from "./Components/Title";
import Grid from "./Components/Grid";
import { destinos_turisticos} from "@/src/lib/destinos";

export default function Home() {
  return (
    <>
    <Title titulo="Destinos para voce"></Title>
    <Grid destinos={destinos_turisticos}/>
    </>
  );
    
    
  
}
