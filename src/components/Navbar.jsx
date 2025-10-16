import { Box, Typography } from "@mui/material";
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import Badge from '@mui/material/Badge';
import { useNavigate, useLocation } from "react-router-dom";

export default function Navbar () {
    const location = useNavigate()
    const path = useLocation()
    
    return (
        <Box sx={{ position: "relative", zIndex: 35 }}>
        <Box
            sx={{
            position: "fixed",
            bottom: 24,
            left: 0,
            right: 0,
            }}
        >
            <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Box
                sx={{
                display: "flex",
                justifyContent: "space-between",
                backgroundColor: "white",
                boxShadow: 2,
                width: "180px",
                px: 5, 
                py: 1, 
                borderRadius: 25,
                }}
            >
                <Box sx={{display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center"}}>
                    <Badge>
                        <AccountBalanceWalletOutlinedIcon onClick={()=> {
                            location('/')
                    }} sx={{ fontSize: {
                                        xl: 28,
                                        lg: 28,
                                        md: 28,
                                        sm: 24,
                                        xs: 24
                                    }, color: `${path.pathname == '/' ? '#FF783A' : '#898989'}`, cursor: "pointer" }}/>
                    </Badge>
                    <Typography sx={{fontFamily: "Poppins", fontSize: {
                        xl : "14px",
                        lg: "14px", 
                        md: "12px",
                        sm: "11px",
                        xs: "11px"
                    }, color: `${path.pathname == '/' ? '#FF783A' : '#898989'}`}}>Buy</Typography>
                </Box>
                <Box sx={{display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center"}}>
                    <Badge>
                        <AccountCircleOutlinedIcon onClick={()=> {
                            location('/customer')
                    }} sx={{ fontSize: {
                                        xl: 28,
                                        lg: 28,
                                        md: 28,
                                        sm: 24,
                                        xs: 24
                                    }, cursor: "pointer", color: `${path.pathname == '/customer' ? '#FF783A' : '#898989'}` }}/>
                    </Badge>
                    <Typography sx={{fontFamily: "Poppins", fontSize: {
                        xl : "14px",
                        lg: "14px", 
                        md: "12px",
                        sm: "11px",
                        xs: "11px"
                    }, color: `${path.pathname == '/customer' ? '#FF783A' : '#898989'}` }}>Profile</Typography>
                </Box>
            </Box>
            </Box>
        </Box>
        </Box>
    )
}