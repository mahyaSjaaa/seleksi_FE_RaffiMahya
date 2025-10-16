import Avatar from '@mui/material/Avatar';
import { deepOrange } from '@mui/material/colors';
import Badge from '@mui/material/Badge';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import Box from '@mui/material/Box';
import { useEffect, useState } from 'react';
import TransaksiPopUp from './TransaksiPopUp';
import NotifPopUp from './NotifPopUp';
import { Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';



export default function TopFixed () {
    const location = useNavigate()
    const [isOpen, setIsOpen] = useState(false)
    const [isOpenNotif, setIsOpenNotif] = useState(false)
    const [datas, setDatas] = useState([])

    useEffect(() => {
        const fetchData = async () => {
            const res = await fetch(`http://localhost:3000/users?name=${localStorage.getItem('token')}`)
            setDatas(await res.json());
        }
        fetchData()
    }, [])

    const handleLogout = () => {
        localStorage.removeItem('token');
        location('/login');
    };


    return(
        <div>
            <TransaksiPopUp  isOpen={isOpen} setIsOpen={() => setIsOpen(!isOpen)}/>
            <NotifPopUp  isOpen={isOpenNotif} setIsOpen={() => setIsOpenNotif(!isOpenNotif)}/>

            <Box sx={{paddingX: {
                    xl: 7.5,
                    lg: 7.5,
                    md: 7.5,
                    sm: 3,
                    xs: 1.8
                }, paddingTop: 2.5, display: "flex", justifyContent:"space-between"}}>
                <Typography sx={{fontFamily: "Poppins", width: "115px", fontWeight: 500, fontSize: "20px", color: "#FF783A"}}>
                    RM-Net
                </Typography>   
                <Badge>
                    <button onClick={handleLogout}>
                        <LogoutOutlinedIcon sx={{ fontSize: {
                                            xl: 24,
                                            lg: 24,
                                            md: 24,
                                            sm: 24,
                                            xs: 20
                                        }, cursor: "pointer" }}/>
                    </button>
                </Badge>
            </Box>
            <Box sx={{display: "flex", justifyContent: "space-between", paddingX: {
                    xl: 7.5,
                    lg: 7.5,
                    md: 7.5,
                    sm: 3,
                    xs: 1.8
                }, paddingTop: 2.5}}>
                <Box sx={{display: "flex", alignItems: "center", gap: 2}}>
                    <Avatar sx={{ bgcolor: deepOrange[500], width: "32px", height:"32px", fontSize: "16px" }}>{datas[0]?.name[0]}</Avatar>
                    <Typography sx={{fontFamily: "Poppins", width: "115px", fontWeight: 500, fontSize: {
                                        xl: "20px",
                                        lg: "20px",
                                        md: "16px",
                                        sm: "16px",
                                        xs: "16px"
                                    }}}>
                        Hi, {datas[0]?.name}!
                    </Typography>            
                </Box>
                <Box sx={{display: "flex", gap: 2}}>
                    <Badge   sx={{"& .MuiBadge-badge": {
                        backgroundColor: "#FF783A", 
                        color: "#FF783A",           
                        },}} variant='dot' invisible={false}>
                        <button onClick={() => setIsOpenNotif(!isOpenNotif)}>
                            <NotificationsNoneOutlinedIcon sx={{ fontSize: {
                                        xl: 24,
                                        lg: 24,
                                        md: 24,
                                        sm: 24,
                                        xs: 20
                                    }, cursor: "pointer" }}/>
                        </button>
                    </Badge>
                    <Badge color="secondary">
                        <button onClick={() => setIsOpen(!isOpen)}>
                            <ReceiptLongOutlinedIcon sx={{ fontSize: {
                                        xl: 24,
                                        lg: 24,
                                        md: 24,
                                        sm: 24,
                                        xs: 20
                                    }, cursor: "pointer" }} on/>
                        </button>
                    </Badge>
                </Box>
            </Box>

            <Box sx={{display: "flex", justifyContent: "center", marginY: 3}}>
                <Box sx={{position: "relative", marginX: {
                    xl: 7.5,
                    lg: 7.5,
                    md: 3,
                    sm: 2,
                    xs: 2
                }, width: "100%", paddingY: 3.5, background: "linear-gradient(90deg, #FF783A 0%, white 80%)", paddingX: {
                    xl: 4.5,
                    lg: 4.5,
                    md: 4.5,
                    sm: 3,
                    xs: 1.8
                }, borderRadius: 3, overflow: "hidden"}}>
                    <Box sx={{zIndex: 37, height: {
                        xl: "248px",
                        lg: "248px",
                        md: "230px",
                        sm: "225px",
                        xs: "200px"
                    }, width: "720px",background: "linear-gradient(90deg, #5CEFB7 0%, #05E891 150%)", position: "absolute", borderRadius: 100, top: 0, left: {
                        xl: 850, 
                        lg: 850,
                        md: 650,
                        sm: 450,
                        xs: 250
                    }}}/>
                    <Box sx={{zIndex:36, height: {
                        xl: "248px",
                        lg: "248px",
                        md: "230px",
                        sm: "225px",
                        xs: "200px"
                    }, width: "720px", background: "linear-gradient(90deg, #5CD4EF 0%, white 120%)", position: "absolute", borderRadius: 100, top: 0, left: {
                        xl: 600,
                        lg: 600,
                        md: 450,
                        sm: 300,
                        xs: 150
                    }}}/>
                    <Box sx={{zIndex:35, height: {
                        xl: "248px",
                        lg: "248px",
                        md: "230px",
                        sm: "225px",
                        xs: "200px"
                    }, width: "720px", background: "linear-gradient(90deg, #15B1D7 0%, white 120%)", position: "absolute", borderRadius: 100, top: 0, left: {
                        xl: 350,
                        lg: 350,
                        md: 250,
                        sm: 150,
                        xs: 70
                    }}}/>

                    <Box sx={{zIndex: 38, position: "relative"}}>
                        <Typography sx={{fontFamily: "Poppins", width: "115px", fontWeight: 200, fontSize: {
                                        xl: "16px",
                                        lg: "16px",
                                        md: "14px",
                                        sm: "14px",
                                        xs: "12px"
                                    }, zIndex: 38}}>
                            No. HP
                        </Typography>
                        <Typography sx={{fontFamily: "Poppins", width: "115px", fontWeight: 700, fontSize: {
                                        xl: "24px",
                                        lg: "24px",
                                        md: "20px",
                                        sm: "18px",
                                        xs: "14px"
                                    }, zIndex: 38}}>
                            {datas[0]?.no}
                        </Typography>
                    </Box>
                    <Box sx={{marginTop: 2}}>
                        <Typography sx={{fontFamily: "Poppins", width: "115px", fontWeight: 200, fontSize: {
                                        xl: "16px",
                                        lg: "16px",
                                        md: "14px",
                                        sm: "14px",
                                        xs: "12px"
                                    }, zIndex: 38, position: "relative"}}>
                            Sisa Paket
                        </Typography>
                        <Box sx={{display: "flex", justifyContent: "center", gap: {
                            xl: 8,
                            lg: 8,
                            md: 4,
                            sm: 1,
                            xs: 1
                        }}}>
                            <Box sx={{paddingX: {
                                xl: 5,
                                lg: 5,
                                md: 2,
                                sm: "1px",
                                xs: "1px"
                            }, paddingY: 2, zIndex:38}}>
                                    <Typography sx={{fontFamily: "Poppins", width: {
                                        xl: "115px",
                                        lg: "115px",
                                        md: "90px",
                                        sm: "90px",
                                        xs: "70px"
                                    }, fontWeight: 200, fontSize: {
                                        xl: "16px",
                                        lg: "16px",
                                        md: "14px",
                                        sm: "14px",
                                        xs: "12px"
                                    }}}>
                                        Durasi
                                    </Typography>
                                    <Typography sx={{fontFamily: "Poppins", width: {
                                        xl: "115px",
                                        lg: "115px",
                                        md: "90px",
                                        sm: "90px",
                                        xs: "70px"
                                    }, fontWeight: 700, fontSize: {
                                        xl: "24px",
                                        lg: "24px",
                                        md: "20px",
                                        sm: "18px",
                                        xs: "14px"
                                    }}}>
                                        {datas[0]?.sisahPaket.durasi}
                                    </Typography>                          
                            </Box>
                            <Box sx={{paddingX: {
                                xl: 5,
                                lg: 5,
                                md: 2,
                                sm: "1px",
                                xs: "1px"
                            }, paddingY: 2, zIndex:38}}>
                                    <Typography sx={{fontFamily: "Poppins", width: {
                                        xl: "115px",
                                        lg: "115px",
                                        md: "110px",
                                        sm: "110px",
                                        xs: "70px"
                                    }, fontWeight: 200, fontSize: {
                                        xl: "16px",
                                        lg: "16px",
                                        md: "14px",
                                        sm: "14px",
                                        xs: "12px"
                                    }}}>
                                        Utama
                                    </Typography>
                                    <Typography sx={{fontFamily: "Poppins", width: {
                                        xl: "115px",
                                        lg: "115px",
                                        md: "90px",
                                        sm: "90px",
                                        xs: "70px"
                                    }, fontWeight: 700, fontSize: {
                                        xl: "24px",
                                        lg: "24px",
                                        md: "20px",
                                        sm: "18px",
                                        xs: "14px"
                                    }}}>
                                        {datas[0]?.sisahPaket.kuotaUtama}
                                    </Typography>                             
                            </Box>
                            <Box sx={{paddingX: {
                                xl: 5,
                                lg: 5,
                                md: 2,
                                sm: "1px",
                                xs: "1px"
                            }, paddingY: 2, zIndex:38}}>
                                    <Typography sx={{fontFamily: "Poppins", width: {
                                        xl: "130px",
                                        lg: "130px",
                                        md: "120px",
                                        sm: "120px",
                                        xs: "70px"
                                    }, fontWeight: 200, fontSize: {
                                        xl: "16px",
                                        lg: "16px",
                                        md: "14px",
                                        sm: "14px",
                                        xs: "12px"
                                    }}}>
                                        Youtube
                                    </Typography>
                                    <Typography sx={{fontFamily: "Poppins", width: {
                                        xl: "115px",
                                        lg: "115px",
                                        md: "90px",
                                        sm: "90px",
                                        xs: "70px"
                                    }, fontWeight: 700, fontSize: {
                                        xl: "24px",
                                        lg: "24px",
                                        md: "20px",
                                        sm: "18px",
                                        xs: "14px"
                                    }}}>
                                        {datas[0]?.sisahPaket.kuotaLainnya.youtube}
                                    </Typography>                         
                            </Box>
                            <Box sx={{paddingX: {
                                xl: 5,
                                lg: 5,
                                md: 2,
                                sm: "0px",
                                xs: "1px"
                            }, paddingY: 2, zIndex:38}}>
                                    <Typography sx={{fontFamily: "Poppins", width: {
                                        xl: "115px",
                                        lg: "115px",
                                        md: "90px",
                                        sm: "90px",
                                        xs: "70px"
                                    }, fontWeight: 200, fontSize: {
                                        xl: "16px",
                                        lg: "16px",
                                        md: "14px",
                                        sm: "14px",
                                        xs: "12px"
                                    }}}>
                                        Chat
                                    </Typography>
                                    <Typography sx={{fontFamily: "Poppins", width: {
                                        xl: "115px",
                                        lg: "115px",
                                        md: "90px",
                                        sm: "90px",
                                        xs: "70px"
                                    }, fontWeight: 700, fontSize: {
                                        xl: "24px",
                                        lg: "24px",
                                        md: "20px",
                                        sm: "18px",
                                        xs: "14px"
                                    }}}>
                                        {datas[0]?.sisahPaket.kuotaLainnya.chat}
                                    </Typography>                         
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </div>
    )
}