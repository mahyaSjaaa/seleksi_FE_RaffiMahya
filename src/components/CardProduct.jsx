import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { Box } from '@mui/material';

export default function CardProduct({setIsOpen, isOpen, dt, setIdProduct}) {
    return(
        <div>
                    <Card sx={{background: "linear-gradient(90deg, white 50%, #FF783A 400%)", transition: "0.3s", "&:hover": {
                        backgroundColor: "#898989",
                    }, width: {
                        xl: 280,
                        lg: 280,
                        md: 400,
                        sm: 400,
                        xs: 400
                    }, height: {
                        xl: 135,
                        lg: 135,
                        md: 115,
                        sm: 100,
                        xs: 70
                    }, margin: 1 }} onClick={() => {setIsOpen(!isOpen)
                                setIdProduct(dt.id)
                            }}>
                        <CardContent sx={{ marginY: {
                            xl: 1,
                            lg: 1,
                            md: 1
                        }}}>
                            <Box sx={{display: {
                                xl: "block",
                                lg: "block",
                                md: "block",
                                sm: "block",
                                xs: "flex"
                            }, justifyContent: {
                                xs: "space-between"
                            }}}>
                                <Box>
                                    <Typography sx={{fontFamily: "Poppins", fontWeight: 200, fontSize: {
                                        xl: "14px",
                                        lg: "14px",
                                        md: "12px",
                                        sm: "12px",
                                        xs: "12px"
                                    }}}>
                                    {dt.name}
                                    </Typography>
                                    <Box sx={{display: "flex", alignItems: "center"}}>
                                        <Typography sx={{color: "#FF783A", fontFamily: "Poppins", width: {
                                            xl: "80px",
                                            lg: "80px",
                                            md: "48px",
                                            sm: "48px",
                                            xs: "48px"
                                        }, fontWeight: 700, fontSize: {
                                            xl: "28px",
                                            lg: "28px",
                                            md: "18px",
                                            sm: "18px",
                                            xs: "16px"
                                        }}}>
                                            {dt.size}
                                        </Typography>
                                        <Typography sx={{fontFamily: "Poppins", fontWeight: 200, fontSize: {
                                            xl: "14px",
                                            lg: "14px",
                                            md: "12px",
                                            sm: "12px",
                                            xs: "12px"
                                        }}}>
                                            {dt.active}
                                        </Typography>
                                    </Box>
                                </Box>
                                <Typography sx={{fontFamily: "Poppins", fontWeight: 200, fontSize: {
                                    xl: "14px",
                                    lg: "14px",
                                    md: "12px",
                                    sm: "12px",
                                    xs: "12px"
                                }}}>
                                Hanya {dt.price}
                                </Typography>
                                {/* <Typography variant="body2" sx={{fontFamily: "Poppins", fontWeight: 200, textOverflow: "ellipsis", overflow:"hidden", width: 240, whiteSpace: "nowrap", fontSize: {
                                    xl: "14px",
                                    lg: "14px",
                                    md: "12px",
                                    sm: "12px",
                                    xs: "12px"
                                }}}>
                                    {dt.desc}
                                </Typography> */}
                            </Box>
                        </CardContent>
                    </Card>
        </div>
    )
}