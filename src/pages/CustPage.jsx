import TopFixed from '../components/TopFixed';
import CustInfo from '../components/CustInfo';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

export default function CustPage() {
    const location = useNavigate()

    useEffect(() => {
        if (!localStorage.getItem('token')) location('/')
    }, [])
    return (
        <div>
            <Navbar/>
            <TopFixed/>
            <CustInfo/>
        </div>
    )
}