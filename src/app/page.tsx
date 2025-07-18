import Image from "next/image";
import Navbar from '../app/navbar/page'
import Footer from '../app/footer/page'
import Products from '../app/Home/page'

export default function Home() {
  return (
    <div>
     <Navbar/>
      <Products/>
    <Footer/>
    </div>
    
  );
}
