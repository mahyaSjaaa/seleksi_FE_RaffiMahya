import TopFixed from "../components/TopFixed"
import Pembelian from '../components/Pembelian';
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function PembelianPage () {
    const location = useNavigate()
    return (
        <>
            <Navbar/>
            
            <TopFixed/>
            <Pembelian/>
        </>       
    )
}