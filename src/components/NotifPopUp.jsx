import { Box } from "@mui/material"
import Typography from '@mui/material/Typography';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import Badge from '@mui/material/Badge';

export default function NotifPopUp({isOpen, setIsOpen}) {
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
                                <Box sx={{paddingX: 2, paddingY: 4, display: "flex", flexDirection: "column", backgroundColor: "white", borderRadius:3, height: "100%", justifyContent: "space-between"}}>
                                    <Box sx={{display: "flex", flexDirection: "column", overflowY: "auto", overflowX:"hidden"}}>
                                        <Box sx={{position: 'relative', zIndex:40}}>
                                        <Box sx={{display: "flex", justifyContent: "space-between"}}>
                                            <Typography sx={{fontFamily: "Poppins", color: "#FF783A", fontWeight: 500, fontSize: "20px", marginBottom: 3}}>
                                                Notifikasi
                                            </Typography>  
                                            <Badge onClick={() => setIsOpen(!isOpen)}>
                                                <CloseOutlinedIcon sx={{ fontSize: 24, color:"#FF783A", cursor: "pointer" }}/>
                                            </Badge>
                                        </Box>
                                        </Box>
                                        <Box sx={{borderRadius: 2, border: "1px solid #C9C9C9",background: "linear-gradient(90deg, white 0%, #FF783A 400%)", display: "flex", justifyContent: "space-between", paddingX: 3, paddingY: 2, marginBottom: 1}}>
                                            <Typography sx={{fontFamily: "Poppins", color: "black", fontWeight: 300, fontSize: "14px"}}>
                                                paketan habis
                                            </Typography>  
                                        </Box>
                                        <Box sx={{borderRadius: 2, border: "1px solid #C9C9C9",background: "linear-gradient(90deg, white 0%, #FF783A 400%)", display: "flex", justifyContent: "space-between", paddingX: 3, paddingY: 2, marginBottom: 1}}>
                                            <Typography sx={{fontFamily: "Poppins", color: "black", fontWeight: 300, fontSize: "14px"}}>
                                                paketan habis
                                            </Typography>  
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>         
                </>
            )}
        </div>
    )
}