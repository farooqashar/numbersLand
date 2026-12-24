import Link from 'next/link';
import Head from 'next/head';
import React from "react";
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import styles from './app.module.css';


export default function NumbersSelected(props) {

    return (
        <div>
            <Head>
                <title>Selected Number Info!</title>
            </Head>

            <Card variant="outlined">
              <CardActionArea>
                <CardContent>
                  <Typography className = {styles.cardLarge} variant="h3" component="h2" gutterBottom>
                      <center>Information! Information! Information!</center>        
                  </Typography>

                  <Typography className = {styles.cardMain} variant="h5" component="h2" gutterBottom>
                      <center>You will find a random fact about the number <i>{props.number}</i> below!</center>        
                  </Typography>

              </CardContent>
            </CardActionArea>

          <CardActions style={{justifyContent: 'center'}}>

            <Button component={Link} href="/" color="primary">Back to Home</Button>

          </CardActions>

      </Card>

            <Card variant="outlined">
              <CardContent>

              <Typography className = {styles.facts} variant="h2" component="h2" gutterBottom>
                    <center>{props.val}</center>        
              </Typography>

              </CardContent>

            </Card>

        </div>
      )
  }