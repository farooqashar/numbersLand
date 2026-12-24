import Head from 'next/head';
import Link from 'next/link';
import React from "react";
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import CardHeader from '@mui/material/CardHeader';
import IconButton from '@mui/material/IconButton';
import styles from './app.module.css';

export default function App() {

  return (
    
    <div>

      <Head>
        <title>Numbers Land</title>
      </Head>

      <main>
        
    <Card variant="outlined">

          <CardHeader 
          className = {styles.cardLight}

          avatar={
            <Avatar className = {styles.cardLight} aria-label="">
              NL
            </Avatar>
          } 

          action={
            <IconButton aria-label="Numbers Land">
            </IconButton>
          }
          title="Numbers Land"
          subheader="2021"
        ></CardHeader>

        <CardActionArea>
          <CardContent>

            <Typography className = {styles.cardLarge} variant="h1" component="h2" gutterBottom>
                <center>Welcome to Numbers Land</center>        
            </Typography>

            <Typography className = {styles.cardMain} variant="h4" component="h2" gutterBottom>
                <center>This is a simple interface for finding more information about random integers via Numbers Land!</center>        
            </Typography>

          </CardContent>
        </CardActionArea>


        <CardActions style={{justifyContent: 'center'}}>

          <Button component={Link} href="/numbersMain" variant="contained" color="primary">Numbers Land</Button>

      </CardActions>

    </Card>

   </main>

    </div>
  )

}
