import type { Metadata } from "next";
import "@/src/app/globals.css"; 


import Header from "@/src/app/Components/Headers"; 
import Footer from "@/src/app/Components/Footer"; 

export const metadata: Metadata = {
  title: "Create Next App",
  description: "DestLista",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body className="min-h-full flex flex-col">
        
        <Header /> 
        
        
        {children} 
        
       
        <Footer /> 
      </body>
    </html>
  );
}