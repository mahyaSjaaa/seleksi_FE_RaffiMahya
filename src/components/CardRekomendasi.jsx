import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';

export default function CardRekomendasi({setIsOpen, isOpen, dt, setIdProduct}) {
    return(
        <div>
            <Card onClick={() => {setIsOpen(!isOpen)
                        setIdProduct(dt.id)
                    }} sx={{ background: "linear-gradient(90deg, white 50%, #FF783A 400%)", transition: "0.3s", "&:hover": {
                    backgroundColor: "#898989"
                },cursor: "pointer",  width: {
                    xl: 300,
                    lg: 300,
                    md: 300,
                    sm: 300,
                    xs: 320
                }, height: 280, boxShadow: 3 }}>
                <CardContent sx={{ marginY: 2}}>
                    <Typography sx={{fontFamily: "Poppins", fontWeight: 200, fontSize: {
                        xl: "16px",
                        lg: "16px",
                        md: "14px",
                        sm: "14px",
                        xs: "14px"
                    }}}>
                    {dt.name}
                    </Typography>
                    <Typography sx={{color: "#FF783A", fontFamily: "Poppins", width: "115px", fontWeight: 700, fontSize: {
                        xl: "38px",
                        lg: "38px",
                        md: "28px",
                        sm: "28px",
                        xs: "28px"
                    }}}>
                        {dt.size}
                    </Typography>
                    <Typography sx={{fontFamily: "Poppins", fontWeight: 200, fontSize: {
                        xl: "16px",
                        lg: "16px",
                        md: "14px",
                        sm: "14px",
                        xs: "14px"
                    }}}>
                    Hanya {dt.price}
                    </Typography>
                    <Typography sx={{fontFamily: "Poppins", fontWeight: 200, fontSize: {
                        xl: "16px",
                        lg: "16px",
                        md: "14px",
                        sm: "14px",
                        xs: "14px"
                    }}}>
                        {dt.active}
                    </Typography>
                    <Typography variant="body2" sx={{fontFamily: "Poppins", fontWeight: 200, textOverflow: "ellipsis", overflow:"hidden", width: 250, whiteSpace: "nowrap", fontSize: {
                        xl: "16px",
                        lg: "16px",
                        md: "14px",
                        sm: "14px",
                        xs: "14px"
                    }}}>
                        {dt.desc}
                    </Typography>
                </CardContent>
                <CardActions>
                    <Button onClick={() => {setIsOpen(!isOpen)
                        setIdProduct(dt.id)
                    }} size="small" sx={{color: "#FF783A", fontFamily: "Poppins", fontWeight: 700, fontSize: "14px"}}>Beli Sekarang!</Button>
                </CardActions>
            </Card>
        </div>
    )
}