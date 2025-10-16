import { Box } from "@mui/material"
import { useEffect, useState } from "react"
import Typography from '@mui/material/Typography';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import Badge from '@mui/material/Badge';

export default function TransaksiPopUp({isOpen, setIsOpen}) {
    const [datas, setDatas] = useState([])

    useEffect(() => {
        const fetchData = async () => {
            const data = await fetch('http://localhost:3000/transaksi')
            setDatas(await data.json())
        }
        fetchData()
    }, [])

    return(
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
                        <Box sx={{position: "relative", zIndex: 40}}>
                            <Box sx={{position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: {
                                xl: "460px",
                                lg: "460px",
                                md: "460px",
                                sm: "460px",
                                xs: "360px"
                            }, height: "580px"}}>
                                <Box sx={{paddingX: 2, paddingY: 4, display: "flex", flexDirection: "column", backgroundColor: "white", borderRadius: 3, height: "100%", justifyContent: "space-between"}}>
                                    <Box sx={{display: "flex", flexDirection: "column", overflowY: "auto", overflowX:"hidden"}}>
                                        <Box sx={{position: 'relative', zIndex:40, marginBottom: 5}}>
                                            <Box sx={{position: "fixed", width: '90%', top: 10}}>
                                                <Box sx={{display: "flex", justifyContent: "space-between", backgroundColor: "white", paddingY: 2}}>
                                                    <Typography sx={{fontFamily: "Poppins", color: "#FF783A", fontWeight: 500, fontSize: "20px"}}>
                                                        History Transaksi
                                                    </Typography>  
                                                    <Badge onClick={() => setIsOpen(!isOpen)}>
                                                        <CloseOutlinedIcon sx={{ fontSize: 24, color:"#FF783A", cursor: "pointer" }}/>
                                                    </Badge>
                                                </Box>
                                            </Box>
                                        </Box>
                                        {datas?.map((dt) => (
                                            <Box key={dt.id} sx={{marginBottom: 1, display: "flex", justifyContent: "space-between", paddingX: 3, paddingY: 2, alignItems: "center", border: "1px solid #C9C9C9", borderRadius: 2, background: "linear-gradient(90deg, white 0%, #FF783A 400%)"}}>
                                                <Box>
                                                    <Typography sx={{fontFamily: "Poppins", color: "black", fontWeight: 300, fontSize: "16px"}}>
                                                        {dt.name} {dt.size}
                                                    </Typography>  
                                                    <Typography sx={{fontFamily: "Poppins", color: "black", fontWeight: 300, fontSize: "14px"}}>
                                                        {dt.tanggal}
                                                    </Typography>  
                                                </Box>
                                                <Typography sx={{fontFamily: "Poppins", color: "black", fontWeight: 300, fontSize: "14px"}}>
                                                    {dt.status}
                                                </Typography>  
                                            </Box>
                                        ))}
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                </>
            )}
        </div>
    )
}