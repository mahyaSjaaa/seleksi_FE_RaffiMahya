import { Box } from "@mui/material"
import Typography from '@mui/material/Typography';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import Diversity2OutlinedIcon from '@mui/icons-material/Diversity2Outlined';
import InterestsOutlinedIcon from '@mui/icons-material/InterestsOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import Badge from '@mui/material/Badge';

export default function CustInfo() {
    return(
        <Box sx={{paddingX: {
                    xl: 7.5,
                    lg: 7.5,
                    md: 7.5,
                    sm: 3,
                    xs: 1.8
                }, paddingBottom: 10}}>
            <Typography sx={{fontFamily: "Poppins", fontWeight: 500, fontSize: {
                xl: "18px",
                lg: "18px",
                md: "14px",
                sm: "14px",
                xs: "14px"
            }, marginY: 2}}>
                Information
            </Typography>   
            <Box sx={{display: "flex", gap: 2, borderBottom: "1px solid #C9C9C9", paddingX: {
                xl: 4.5,
                lg: 4.5,
                md: 4.5,
                sm: 3,
                xs: 1.8
            }, paddingY: 2, marginBottom: 1}}>
                <Badge>
                    <InfoOutlinedIcon sx={{ fontSize: {
                        xl: 24,
                        lg: 24,
                        md: 24,
                        sm: 24,
                        xs: 20
                    }, cursor: "pointer" }}/>
                </Badge>
                <Typography sx={{fontFamily: "Poppins", fontWeight: 300, fontSize: {
                    xl: "16px",
                    lg: "16px",
                    md: "14px",
                    sm: "14px",
                    xs: "12px"
                }}}>
                    Info SIM
                </Typography>   
            </Box>
            <Box sx={{borderBottom: "1px solid #C9C9C9", paddingX: {
                    xl: 4.5,
                    lg: 4.5,
                    md: 4.5,
                    sm: 3,
                    xs: 1.8
                }, display: "flex" ,paddingY: 2, gap: 2, marginBottom: 1}}>
                <Badge>
                    <Diversity2OutlinedIcon sx={{ fontSize: {
                        xl: 24,
                        lg: 24,
                        md: 24,
                        sm: 24,
                        xs: 20
                    }, cursor: "pointer" }}/>
                </Badge>
                <Typography sx={{fontFamily: "Poppins", fontWeight: 300, fontSize: {
                    xl: "16px",
                    lg: "16px",
                    md: "14px",
                    sm: "14px",
                    xs: "12px"
                }}}>
                    RM+ Referal
                </Typography>   
            </Box>
            <Box sx={{borderBottom: "1px solid #C9C9C9", paddingX: {
                    xl: 4.5,
                    lg: 4.5,
                    md: 4.5,
                    sm: 3,
                    xs: 1.8
                }, display: "flex" ,paddingY: 2, gap:2, marginBottom: 1}}>
                <Badge>
                    <InterestsOutlinedIcon sx={{ fontSize: {
                        xl: 24,
                        lg: 24,
                        md: 24,
                        sm: 24,
                        xs: 20
                    }, cursor: "pointer" }}/>
                </Badge>
                <Typography sx={{fontFamily: "Poppins", fontWeight: 300, fontSize: {
                    xl: "16px",
                    lg: "16px",
                    md: "14px",
                    sm: "14px",
                    xs: "12px"
                }}}>
                    My Interest
                </Typography>   
            </Box>
            <Box sx={{borderBottom: "1px solid #C9C9C9", paddingX: {
                    xl: 4.5,
                    lg: 4.5,
                    md: 4.5,
                    sm: 3,
                    xs: 1.8
                }, display: "flex" ,paddingY: 2, gap:2, marginBottom: 1}}>
                <Badge>
                    <FavoriteBorderOutlinedIcon sx={{ fontSize: {
                        xl: 24,
                        lg: 24,
                        md: 24,
                        sm: 24,
                        xs: 20
                    }, cursor: "pointer" }}/>
                </Badge>
                <Typography sx={{fontFamily: "Poppins", fontWeight: 300, fontSize: {
                    xl: "16px",
                    lg: "16px",
                    md: "14px",
                    sm: "14px",
                    xs: "12px"
                }}}>
                    Favourite
                </Typography>   
            </Box>
        </Box>
    )
}