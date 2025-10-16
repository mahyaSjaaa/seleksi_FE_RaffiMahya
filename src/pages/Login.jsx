import { Box, TextField, InputLabel, OutlinedInput,InputAdornment, IconButton } from "@mui/material"
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom";
import Typography from '@mui/material/Typography';

export default function Login () {
    const [username, setUsername] = useState('')
    const [pass, setPass] = useState('')
    const [showPassword, setShowPassword] = useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);
    const handleMouseDownPassword = (event) => {
    event.preventDefault();
    };

    const handleMouseUpPassword = (event) => {
    event.preventDefault();
    };

    const location = useNavigate()

    useEffect(() => {
        const token = localStorage.getItem('token')
        if(token) location('/')
    }, [])

    const handeLogin = async () => {
        const res = await fetch(`http://localhost:3000/users?name=${username}`)
        const dataUers = await res.json();
        console.log(dataUers);
        
        if(!dataUers || pass != dataUers[0]?.password){
            console.log('credential salah');
            return
        }

        localStorage.setItem('token', dataUers[0].name)
        localStorage.setItem('ads', 1)
        location('/')
    }

    return (
        <Box>
            <Box sx={{position: "relative"}}>
                <Box sx={{position: "fixed",boxShadow: 2 ,zIndex: -5, bottom: 300, right: {
                    xl: 500,
                    lg: 500,
                    md: 100,
                    sm: 100,
                    xs: 100
                }, backgroundColor: "#FF783A", width: "1300px", height: "1270px", borderRadius: 500}}/>
                <Box sx={{position: "fixed",zIndex: -10, bottom: 100, left: {
                    xl: 500,
                    lg: 500,
                    md: 100,
                    sm: 100,
                    xs: 100
                }, backgroundColor: "#F60E0C", width: "1300px", height: "1270px", borderRadius: 500}}/>
                <Box sx={{position: "fixed",zIndex: -5, boxShadow: 4, top: 300, left: {
                    xl: 500,
                    lg: 500,
                    md: 100,
                    sm: 100,
                    xs: 100
                }, backgroundColor: "#FDD30B", width: "1300px", height: "1270px", borderRadius: 500}}/>
                <Box sx={{position: "fixed",zIndex: -10, top: 100, right: {
                    xl: 500,
                    lg: 500,
                    md: 100,
                    sm: 100,
                    xs: 100
                }, backgroundColor: "#9BFFD9", width: "1300px", height: "1270px", borderRadius: 500}}/>
            </Box>
                    <Box sx={{zIndex: 40, display: "flex", justifyContent: "center", alignItems: "center", height: "100vh"}}>
                        <Box sx={{borderRadius: 3, boxShadow: 4, backgroundColor: "white", width: "25rem", display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "center", height: "30rem", gap: 1, paddingY: 8}}>
                            <Box sx={{display: "flex", flexDirection: "column", justifyContent: "center"}}>
                                <Typography sx={{display: "flex", justifyContent: "center", fontFamily: "Poppins", fontWeight: 600, fontSize: "20px", color: "#FF783A"}}>
                                    RM-Net
                                </Typography>  
                                <Typography sx={{ display: "flex", justifyContent: "center", fontFamily: "Poppins", fontWeight: 600, fontSize: "20px", color: "#FF783A"}}>
                                    Welcome,
                                </Typography>  
                                <Typography sx={{display: "flex", width: "300px", justifyContent: "center",  fontFamily: "Poppins", fontWeight: 200, fontSize: "14px", color: "#FF783A", textAlign: "center"}}>
                                    Gunakan username yang disesuaikan: user1 atau user2, dan password nya 12345678
                                </Typography>  
                            </Box>

                            <Box sx={{display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "center", gap: 2}}>
                                <div>
                                    <TextField sx={{width: "20rem",}}
                                    label="username"
                                    id="outlined-size-small"
                                    size="small"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    />
                                </div>
                                <div>
                                    <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
                                    <OutlinedInput size="small" sx={{width: "20rem"}} value={pass} onChange={(e) => setPass(e.target.value)}
                                        id="outlined-adornment-password"
                                        type={showPassword ? 'text' : 'password'}
                                        endAdornment={
                                        <InputAdornment position="end">
                                            <IconButton
                                            aria-label={
                                                showPassword ? 'hide the password' : 'display the password'
                                            }
                                            onClick={handleClickShowPassword}
                                            onMouseDown={handleMouseDownPassword}
                                            onMouseUp={handleMouseUpPassword}
                                            edge="end"
                                            >
                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                            </IconButton>
                                        </InputAdornment>
                                        }
                                        label="Password"
                                    />
                                </div>
                            </Box>
                            <Box onClick={handeLogin} sx={{backgroundColor: "#FF783A", borderRadius: 2, width: "20rem", paddingY: 1, display: "flex", justifyContent: "center", marginX: 5, cursor: "pointer", transition: "0.3s", "&:hover": {
                            backgroundColor: "#D74400",
                            }}}>
                                <button>
                                        <Typography sx={{display: "flex", justifyContent: "center", fontFamily: "Poppins", color: "white", fontWeight: 500, fontSize: "14px", cursor: "pointer"}}>
                                            Login
                                        </Typography>  
                                </button>
                            </Box>
                        </Box>
                    </Box>
        </Box>
    )
}