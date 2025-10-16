import { Box } from "@mui/material"
import Typography from '@mui/material/Typography';
import { useEffect, useState } from "react"
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import Badge from '@mui/material/Badge';
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';
import { useNavigate } from "react-router-dom";

export default function PaymentPopUp ({isOpen, setIsOpen, productId}) {
    const location = useNavigate()
    const [isOpenPaymentMethod, setIsOpenPaymentMethod] = useState(false)
    const [isOpenPayment, setIsOpenPayment] = useState(false)
    const [method, setMethod] = useState('')
    const [datas, setDatas] = useState([])
    const [userData, setUserData] = useState([])

    useEffect(() => {
        if(!localStorage.getItem('token')) location('/login')
        const fetchData = async () => {
            console.log(productId);
            
            const res = await fetch(`http://localhost:3000/products/${productId}`)
            setDatas(await res.json());
        }

        const fetchUserData = async() => {
            const res = await fetch(`http://localhost:3000/users?name=${localStorage.getItem('token')}`)
            setUserData(await res.json())
        }

        fetchData()
        fetchUserData()
    }, [isOpen])

    const handleBayar = async (id, name, size) => {
        const res = await fetch('http://localhost:3000/transaksi', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            }, body: JSON.stringify({
                productId: id,
                name: name,
                size: size,
                tanggal: "25 september 2025",
                status: "berhasil"
            })
        })
        console.log(res);
        
    }

    return (
        <div>
            {isOpen && (
                <>
                    <Box
                    sx={{
                        position: "fixed",
                        inset: 0,
                        backgroundColor: "rgba(0,0,0,0.5)",
                        backdropFilter: "blur(5px)",
                        zIndex: 39,
                    }}
                    />      
                    {isOpenPaymentMethod ? (


                        // ======================== Pilihan Metode Pembayaran ====================================
                        <Box sx={{position: "relative", zIndex: 40}}>
                            <Box sx={{position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: {
                                xl: "460px",
                                lg: "460px",
                                md: "460px",
                                sm: "460px",
                                xs: "360px"
                            }, height: "580px"}}>
                                <Box sx={{paddingX: 2, paddingY: 4, display: "flex", flexDirection: "column", backgroundColor: "white", height: "100%", justifyContent: "space-between",  border: "2px solid #C9C9C9", borderRadius: 3}}>
                                    <Box sx={{display: "flex", flexDirection: "column", gap: 2}}>
                                        <Box sx={{display: "flex", justifyContent: "space-between"}}>
                                            <Badge>
                                                <ArrowBackOutlinedIcon onClick={()=> {setIsOpenPaymentMethod(!isOpenPaymentMethod)
                                                setIsOpen(true)
                                            }} sx={{ fontSize: 24, color:"#FF783A", cursor: "pointer" }}/>
                                            </Badge>
                                            <Typography sx={{fontFamily: "Poppins", color: "#FF783A", fontWeight: 500, fontSize: "20px"}}>
                                                Payment
                                            </Typography>  
                                            <Badge onClick={() => {setIsOpenPaymentMethod(!isOpenPaymentMethod)
                                                setIsOpen(!isOpen)
                                            }}>
                                                <CloseOutlinedIcon sx={{ fontSize: 24, color:"#FF783A", cursor: "pointer" }}/>
                                            </Badge>
                                        </Box>
                                        <Box>
                                            <Typography sx={{fontFamily: "Poppins", color: "black", fontWeight: 300, fontSize: "14px", marginTop: 1}}>
                                                No. Telp
                                            </Typography>  
                                            <Typography sx={{fontFamily: "Poppins", color: "black", fontWeight: 600, fontSize: "16px", marginBottom: 1}}>
                                                {userData[0]?.no}
                                            </Typography>  
                                            <Typography sx={{fontFamily: "Poppins", color: "black", fontWeight: 300, fontSize: "14px"}}>
                                                Paket yang Dibeli
                                            </Typography>  
                                            <Typography sx={{fontFamily: "Poppins", color: "black", fontWeight: 600, fontSize: "16px", marginBottom: 1}}>
                                                {datas.name}
                                            </Typography>  
                                            <Typography sx={{fontFamily: "Poppins", color: "black", fontWeight: 300, fontSize: "14px"}}>
                                                Durasi Paket
                                            </Typography>  
                                            <Typography sx={{fontFamily: "Poppins", color: "black", fontWeight: 600, fontSize: "16px"}}>
                                                {datas.active}
                                            </Typography>  
                                        </Box>
                                        <Box>
                                            <Typography sx={{fontFamily: "Poppins", color: "black", fontWeight: 300, fontSize: "16px", marginTop: 2.5, marginBottom: 3.5}}>
                                                Pilih Metode Pembayaran
                                            </Typography>  
                                            <Box sx={{display: "flex", justifyContent: "space-between", gap: {
                                                sm: 1,
                                                xs: 1
                                            }}}>
                                                <Box onClick={() => setMethod('qris')} sx={{transition: "0.3s", "&:hover": {
                                                        backgroundColor: "#FF783A"
                                                    }, "&:focus": {
                                                        backgroundColor: "#FF783A"
                                                    }, border: "1px solid #FF783A", cursor: "pointer", borderRadius: 2, width: "86px", height: "96px", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", backgroundColor: `${method == 'qris' ? '#FF783A' : 'white'}`}}>
                                                    <Typography sx={{fontFamily: "Poppins", color: "black", fontWeight: 400, fontSize: "16px"}}>
                                                        QRIS
                                                    </Typography>  
                                                </Box>
                                                <Box onClick={() => setMethod('bca')} sx={{transition: "0.3s", "&:hover": {
                                                        backgroundColor: "#5CEFB7"
                                                    }, "&:focus": {
                                                        backgroundColor: "#5CEFB7"
                                                    }, backgroundColor: `${method == 'bca' ? '#5CEFB7' : 'white'}`, border: "1px solid #5CEFB7", cursor: "pointer", width: "86px", height: "96px", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", borderRadius: 2}}>
                                                    <Typography sx={{fontFamily: "Poppins", color: "black", fontWeight: 400, fontSize: "16px"}}>
                                                        BCA
                                                    </Typography> 
                                                </Box>
                                                <Box onClick={() => setMethod('bni')} sx={{transition: "0.3s", "&:hover": {
                                                        backgroundColor: "#5CD4EF"
                                                    }, "&:focus": {
                                                        backgroundColor: "#5CD4EF"
                                                    }, backgroundColor: `${method == 'bni' ? '#5CD4EF' : 'white'}`, border: "1px solid #5CD4EF", cursor: "pointer", width: "86px", height: "96px", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", borderRadius: 2}}>
                                                    <Typography sx={{fontFamily: "Poppins", color: "black", fontWeight: 400, fontSize: "16px"}}>
                                                        BNI
                                                    </Typography> 
                                                </Box>
                                                <Box onClick={() => setMethod('mandiri')} sx={{transition: "0.3s", "&:hover": {
                                                        backgroundColor: "#15B1D7"
                                                    }, "&:focus": {
                                                        backgroundColor: "#15B1D7"
                                                    }, backgroundColor: `${method == 'mandiri' ? '#15B1D7' : 'white'}`, border: "1px solid #15B1D7", cursor: "pointer", width: "86px", height: "96px", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", borderRadius: 2}}>
                                                    <Typography sx={{fontFamily: "Poppins", color: "black", fontWeight: 400, fontSize: "16px"}}>
                                                        MANDIRI
                                                    </Typography> 
                                                </Box>
                                            </Box>
                                        </Box>
                                    </Box>
                                    <Box sx={{}}>
                                        <Box onClick={() => {
                                            handleBayar(datas.id, datas.name, datas.size)
                                            setIsOpenPayment(!isOpenPayment)}} sx={{display: "flex", justifyContent: "space-between", paddingX: 4, backgroundColor: "#FF783A", paddingY: 1, borderRadius: 3, cursor: "pointer", transition: "0.3s", "&:hover": {
                                            backgroundColor: "#D74400",
                                            }}}>
                                            <Typography sx={{fontFamily: "Poppins", color: "white", fontWeight: 500, fontSize: "14px"}}>
                                                Bayar
                                            </Typography>  
                                            <Typography sx={{fontFamily: "Poppins", color: "white", fontWeight: 500, fontSize: "14px"}}>
                                                {datas.price}
                                            </Typography>  
                                        </Box>  
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    ) : (


                        // ================================== Keterangan Product ====================================
                        <Box sx={{position: "relative", zIndex: 40}}>
                            <Box sx={{position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: {
                                xl: "460px",
                                lg: "460px",
                                md: "460px",
                                sm: "460px",
                                xs: "360px"
                            }, height: "580px"}}>
                                <Box sx={{borderRadius: 3, paddingX: 2, paddingY: 4, display: "flex", flexDirection: "column", backgroundColor: "white", height: "100%", border: "2px solid #C9C9C9", justifyContent: "space-between"}}>
                                    <Box sx={{display: "flex", flexDirection: "column", gap: 8}}>
                                        <Box sx={{display: "flex", justifyContent: "space-between"}}>
                                            <Typography sx={{fontFamily: "Poppins", color: "#FF783A", fontWeight: 500, fontSize: "20px"}}>
                                                Keterangan
                                            </Typography>  
                                            <Badge onClick={() => setIsOpen(!isOpen)}>
                                                <CloseOutlinedIcon sx={{ fontSize: 24, color:"#FF783A", cursor: "pointer" }}/>
                                            </Badge>
                                        </Box>
                                        <Box>
                                            <Typography sx={{fontFamily: "Poppins", color: "black", fontWeight: 300, fontSize: "16px"}}>
                                                {datas.desc}
                                            </Typography>  
                                        </Box>
                                    </Box>
                                    <Box onClick={() => {
                                            setIsOpenPaymentMethod(!isOpenPaymentMethod)
                                            }} sx={{backgroundColor: "#FF783A", paddingY: 1, borderRadius: 3, cursor: "pointer", transition: "0.3s", "&:hover": {
                            backgroundColor: "#D74400",
                            }}}>
                                        <Typography sx={{display: "flex", justifyContent: "center", fontFamily: "Poppins", color: "white", fontWeight: 500, fontSize: "14px"}}>
                                            Lanjut
                                        </Typography>  
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    )} 


                    {/* =================================== Setelah Pembayaran ===================================== */}
                    {isOpenPayment && (
                        <Box sx={{position: "relative", zIndex: 40}}>
                            <Box sx={{position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: {
                                xl: "460px",
                                lg: "460px",
                                md: "460px",
                                sm: "460px",
                                xs: "360px"
                            }, height: "580px"}}>
                                <Box sx={{paddingX: 2, paddingY: 4, display: "flex", flexDirection: "column", backgroundColor: "white", border: "2px solid #C9C9C9", borderRadius: 3, height: "100%", justifyContent: "space-between"}}>
                                    <Box sx={{display: "flex", flexDirection: "column", gap: 2}}>
                                        <Box sx={{display: "flex", justifyContent: "space-between"}}>
                                            <Typography sx={{fontFamily: "Poppins", color: "#FF783A", fontWeight: 500, fontSize: "20px"}}>
                                                {method == 'qris' && 'Scan QRIS'}
                                                {method == 'bca' && 'Transfer BCA'}
                                                {method == 'bni' && 'Transfer BNI'}
                                                {method == 'mandiri' && 'Transfer Mandiri'}
                                            </Typography>  
                                            <p>
                                            </p>
                                            <Badge onClick={() => {setIsOpenPayment(!isOpenPayment)
                                            setIsOpenPaymentMethod(false)
                                                setIsOpen(!isOpen)
                                            }}>
                                                <CloseOutlinedIcon sx={{ fontSize: 24, color:"#FF783A", cursor: "pointer" }}/>
                                            </Badge>
                                        </Box>
                                        <Box>
                                            <Typography sx={{fontFamily: "Poppins", color: "black", fontWeight: 300, fontSize: "14px"}}>
                                                {method == 'qris' && 'Pembayaran berhasil menggunakan QRIS'}
                                                {method == 'bca' && 'Pembayaran berhasil melalui Virtual Account 1234567890'}
                                                {method == 'bni' && 'Pembayaran berhasil melalui Virtual Virtual Account 0987654321'}
                                                {method == 'mandiri' && 'Pembayaran berhasil melalui Virtual Virtual Account 56789098765'}
                                            </Typography>  
                                        </Box>
                                    </Box>
                                    <Box sx={{}}>
                                        <Box onClick={() => {setIsOpenPayment(!isOpenPayment)
                                            setIsOpenPaymentMethod(false)
                                            setIsOpen(false)
                                        }} sx={{display: "flex", backgroundColor: "#FF783A", transition: "0.3s", "&:hover": {backgroundColor: "#FF783A"},justifyContent: "center", paddingX: 4, paddingY: 1, borderRadius: 2, cursor: "pointer"}}>
                                        <Typography sx={{display: "flex", justifyContent: "center", fontFamily: "Poppins", color: "white", fontWeight: 500, fontSize: "14px"}}>
                                            Tutup
                                        </Typography>  
                                        </Box>  
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    )}          
                </>
            )}
        </div>
    )
}