import { Box } from "@mui/material"
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import Badge from '@mui/material/Badge';

export default function AdsPopUp({adsOpen, setAdsOpen}) {
    return(
        <div>
            {adsOpen && (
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
                                <Box sx={{paddingX: 2, paddingY: 4, display: "flex", flexDirection: "column", backgroundImage: 'url("./public/ads.png")', borderRadius:3, height: "100%", justifyContent: "space-between"}}>
                                    <Box sx={{display: "flex", flexDirection: "column", overflowY: "auto", overflowX:"hidden"}}>
                                        <Box sx={{position: 'relative', zIndex:40}}>
                                        <Box sx={{display: "flex", justifyContent: "end"}}>
                                            <Badge onClick={() => {
                                                localStorage.setItem('ads', 1)
                                                setAdsOpen(!adsOpen)}}>
                                                <CloseOutlinedIcon sx={{ fontSize: 24, color:"white", cursor: "pointer" }}/>
                                            </Badge>
                                        </Box>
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