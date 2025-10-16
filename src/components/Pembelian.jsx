// Import Swiper React components
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from 'swiper/modules';
import Typography from '@mui/material/Typography';
import { Box, TextField } from '@mui/material';
import { useEffect, useState } from 'react';
import PaymentPopUp from './PaymentPopUp';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import AdsPopUp from './AdsPopUp';
import CardRekomendasi from './CardRekomendasi';
import CardProduct from './CardProduct';

export default function Pembelian () {
    const [isOpen, setIsOpen] = useState(false)
    const [datasSpesial, setDatasSpesial] = useState([])
    const [dataBiasa, setDatasBiasa] = useState([])
    const [idProduct, setIdProduct] = useState('')
    const [filter, setFiler] = useState(0)
    const [namaPekt, setNamaPaket] = useState('')
    const [filterSizeMin, setFilterSizeMin] = useState('')
    const [filterSizeMax, setFilterSizeMax] = useState('')
    const [filterHargaMin, setFilterHargaMin] = useState('')
    const [filterHargaMax, setFilterHargaMax] = useState('')
    const [refresh, setRefresh] = useState(false)
    const [stateClose, setStateClose] = useState(false)
    const [adsOpen, setAdsOpen] = useState(false)
    const banner = [
    { bg: "./banner1.png" },
    { bg: "/banner2.png" },
    { bg: "/banner3.png" },
    ];

    useEffect(() => {
        if(localStorage.getItem('ads') == 1){
            setAdsOpen(true)
        }
        const fetchData = async () => {
            try {
                const res = await fetch('http://localhost:3000/products')
                const filterDatas = await res.json()

                setDatasSpesial(filterDatas.filter(dt => dt.type == 'spesial'))
                setDatasBiasa(filterDatas.filter(dt => dt.type == 'biasa'))
            } catch (error) {
                console.log(error);
            }
        }
        fetchData()
    }, [refresh])

    const handleFilter = async () => {        
        const res = await fetch('http://localhost:3000/products')
        const datas = await res.json()
        int
        if(filter == 10){
            const filtered = datas.filter(dt => dt.name.toLowerCase().includes(`${namaPekt}`))
            setDatasBiasa(filtered)
            setStateClose(!stateClose)
        }
        if(filter == 20){
            const filtered = datas.filter(dt => parseInt(dt.size) >= parseInt(filterSizeMin) && parseInt(dt.size) <= parseInt(filterSizeMax))
            setDatasBiasa(filtered)
            setStateClose(!stateClose)
        }
        if(filter == 30){
            const filtered = datas.filter(dt => parseInt(dt.price.replace(/[^\d]/g, ''), 10) >= parseInt(filterHargaMin) && parseInt(dt.price.replace(/[^\d]/g, ''), 10) <= parseInt(filterHargaMax))
            setDatasBiasa(filtered)
            setStateClose(!stateClose)
        }
    }

    return (
        <div>
            <AdsPopUp adsOpen={adsOpen} setAdsOpen={setAdsOpen} />
            <PaymentPopUp isOpen={isOpen} setIsOpen={setIsOpen} productId={idProduct}/>

            {/* ================================== Card rekomendasi ==============================================*/}
            <Box sx={{paddingX: {
                    xl: 7.5,
                    lg: 7.5,
                    md: 7.5,
                    sm: 3,
                    xs: 1.8
                }}}>
                <Typography sx={{fontFamily: "Poppins", fontWeight: 500, fontSize: {
                                        xl: "18px",
                                        lg: "18px",
                                        md: "14px",
                                        sm: "14px",
                                        xs: "14px"
                                    }, marginY: 2}}>
                    Rekomendasi Hanya Untuk mu!
                </Typography>   
                <Swiper
                modules={[Navigation, Pagination, Scrollbar, A11y]}
                scrollbar={{ draggable: true }}
                breakpoints={{
                    0: { slidesPerView: 1.2, spaceBetween: 20, centeredSlides: true },   
                    640: { slidesPerView: 2, centeredSlides: false, spaceBetween: 20 },    
                    768: { slidesPerView: 2.5, centeredSlides: false, spaceBetween: 50 },    
                    1024: { slidesPerView: 4, centeredSlides: false },
                    1280: { slidesPerView: 4, spaceBetween: 50, centeredSlides: false }    
                }}      
                onSlideChange={() => console.log('slide change')}
                onSwiper={(swiper) => console.log(swiper)}
                style={{
                    overflow: "hidden"
                }}
                >
                    {datasSpesial?.map((dt) => (
                        <SwiperSlide key={dt.id}>
                            <CardRekomendasi setIsOpen={setIsOpen} isOpen={isOpen} dt={dt} setIdProduct={setIdProduct}/>
                        </SwiperSlide>
                    ))}
                <Box sx={{height: "20px"}}></Box>
                </Swiper>
            </Box>

            {/*================================= Banner auto slide ============================================*/}
            <Swiper
            modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
            spaceBetween={50}
            slidesPerView={1.2}
            centeredSlides={true}
            onSlideChange={() => console.log('slide change')}
            onSwiper={(swiper) => console.log(swiper)}
            style={{
                overflow: "hidden",
            }}
            autoplay= {{
                delay: 2500,
                disableOnInteraction: false
            }}
            >
                {banner?.map((dt) => (
                    <SwiperSlide key={dt.bg}>
                        <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            backgroundImage: `url(${dt.bg})`,
                            backgroundSize: "contain",
                            backgroundRepeat: "no-repeat",
                            backgroundPosition: "center",
                            width: {
                            xl: "1120px",
                            lg: "1120px",
                            md: "800px",
                            sm: "600px",
                            xs: "360px",
                            },
                            height: {
                            xl: "240px",
                            lg: "240px",
                            md: "240px",
                            sm: "240px",
                            xs: "120px",
                            },
                            borderRadius: 3,
                            marginTop: 5,
                        }}
                        />

                    </SwiperSlide>
                ))}
            <Box sx={{height: "20px"}}/>
            </Swiper>

            <Box sx={{paddingX: {
                    xl: 4.5,
                    lg: 4.5,
                    md: 4.5,
                    sm: 3,
                    xs: 1.8
                }, paddingY: 3.5, marginBottom: 10}}>
                <Box>
                    <Typography sx={{fontFamily: "Poppins", fontWeight: 500, fontSize: {
                                        xl: "18px",
                                        lg: "18px",
                                        md: "14px",
                                        sm: "14px",
                                        xs: "14px"
                                    }, marginBottom: 2}}>
                        Rekomendasi Lainnya
                    </Typography>  
                    
                {/* ======================================= Pilihan Filter ============================================= */}
                    <Box sx={{display: "flex", flexDirection: {xs: "column", sm: "column", md: "row"}, justifyContent: {md: "flex-start"}, alignItems: {xs: "stretch", sm: "stretch", md: "center"}, gap: 2, marginBottom: 1.5}}>
                        <Box>
                            <Select
                            size='small'
                            displayEmpty
                            inputProps={{ 'aria-label': 'Without label' }}
                            value={filter}
                            onChange={(e) => setFiler(e.target.value)}
                            sx={{width: {xs: "100%", sm: "100%", md: "auto"}}}
                            >
                                <MenuItem value={0}>Cari Berdasarkan</MenuItem>
                                <MenuItem value={10}>Nama Paket</MenuItem>
                                <MenuItem value={20}>Ukuran Kuota</MenuItem>
                                <MenuItem value={30}>Harga</MenuItem>
                            </Select>
                        </Box>
                        <Box sx={{display: "flex", justifyContent: "center", alignItems: "center", width: {xs: "100%", sm: "100%", md: "auto"}}}>
                            {filter == 10 && (
                                <Box sx={{width: {xs: "100%", sm: "100%", md: "480px", lg: "480px", xl: "480px"}}}>
                                    <TextField
                                    value={namaPekt}
                                    onChange={(e) => setNamaPaket(e.target.value)}
                                    size='small'
                                    fullWidth
                                    placeholder="Cari berdasarkan nama paket"
                                    />
                                </Box>
                            )}
                            {filter == 20 && (
                                <Box sx={{display: "flex", flexDirection: {xs: "column", sm: "row"}, gap: 1, width: {xs: "100%", sm: "100%", md: "auto"}}}>
                                    <TextField
                                    value={filterSizeMin}
                                    onChange={(e) => setFilterSizeMin(e.target.value)}
                                    size='small'
                                    sx={{width: {xs: "100%", sm: "235px", md: "235px", lg: "235px", xl: "235px"}}}
                                    placeholder="mulai dari ... GB"
                                    />
                                    <TextField
                                    value={filterSizeMax}
                                    onChange={(e) => setFilterSizeMax(e.target.value)}
                                    size='small'
                                    sx={{width: {xs: "100%", sm: "235px", md: "235px", lg: "235px", xl: "235px"}}}
                                    placeholder="hingga dari ... GB"
                                    />
                                </Box>
                            )}
                            {filter == 30 && (
                                <Box sx={{display: "flex", flexDirection: {xs: "column", sm: "row"}, gap: 1, width: {xs: "100%", sm: "100%", md: "auto"}}}>
                                    <TextField
                                    value={filterHargaMin}
                                    onChange={(e) => setFilterHargaMin(e.target.value)}
                                    size='small'
                                    sx={{width: {xs: "100%", sm: "235px", md: "235px", lg: "235px", xl: "235px"}}}
                                    placeholder="mulai dari Rp."
                                    />
                                    <TextField
                                    value={filterHargaMax}
                                    onChange={(e) => setFilterHargaMax(e.target.value)}
                                    size='small'
                                    sx={{width: {xs: "100%", sm: "235px", md: "235px", lg: "235px", xl: "235px"}}}
                                    placeholder="hingga dari Rp."
                                    />
                                </Box>
                            )}
                            {filter != 0 && (
                                <Box>
                                    {stateClose ? (
                                        <IconButton type="button" aria-label="search" onClick={() => {
                                            setNamaPaket('')
                                            setFilterHargaMax('')
                                            setFilterHargaMin('')
                                            setFilterSizeMax('')
                                            setFilterSizeMin('')
                                            setStateClose(!stateClose)
                                            setRefresh(!refresh)
                                        }}>
                                            <CloseOutlinedIcon />
                                        </IconButton>
                                    ): (
                                        <IconButton type="button" aria-label="search" onClick={handleFilter}>
                                            <SearchIcon />
                                        </IconButton>
                                    )}
                                </Box>
                            )}
                        </Box>
                    </Box> 
                </Box>

                {/* ====================================== Card Product ============================================== */}
                <Box sx={{cursor: "pointer", display: "flex", flexWrap: "wrap", justifyContent: "center"}}>
                    {dataBiasa?.map((dt) => (
                        <CardProduct key={dt.id} isOpen={isOpen} setIsOpen={setIsOpen} dt={dt} setIdProduct={setIdProduct} />
                    ))}
                </Box>
            </Box>
        </div>
    )
}