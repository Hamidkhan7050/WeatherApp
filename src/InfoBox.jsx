import React from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

function InfoBox({info}) {
        if (!info) {
        return null;   // 🔥 prevents crash
        }
    
    return (
        <div className='Infobox'>
            <br />
            <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                    sx={{ height: 140 }}
                    image={info.image}
                    title="green iguana"
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {info.city}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        weather:{info.weather}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Temprature:{info.tempC}&deg;C
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Temprature:{info.tempF}&deg;F
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        windSpeed:{info.windspeed}kph
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Humidity:{info.humidity}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        feelslike:{info.feelslike}
                    </Typography>
                </CardContent>
                
            </Card>

        </div>
    )
}

export default InfoBox
