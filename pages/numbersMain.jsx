import Head from 'next/head';
import Link from 'next/link';
import React, { useState, useEffect } from "react";
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import axios from "axios";
import NumbersSelected from './numbersSelected';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import styles from './app.module.css';


export default function NumbersMain() {

  const [allData, setAllData] = useState({});
  const [data, setData] = useState({});
  const [numbersURL, setNumbersURL] = useState("http://numbersapi.com/1..100");
  const [selectedData, setselectedData] = useState([]);
  const [numberSelected, setNumberSelected] = useState(null);


  const numbersWithAxios = async () => {
    const response = await axios.get(numbersURL);
    setData(Object.keys(response.data));
    setAllData(response.data);
  };

  useEffect(() => {
    numbersWithAxios();
  }, [numbersURL]);

  function onclick(value){
      setselectedData(allData[value]);
      setNumberSelected(value);
  }

    if (selectedData.length != 0) {
        return (
            <NumbersSelected number={numberSelected} val={selectedData} />
        )
    }

  return (

    <div>
      <Head>
        <title>Numbers Land</title>
      </Head>

      <main>

          <div>

          <Card variant="outlined">

          <CardActionArea>
            <CardContent>
              <Typography className = {styles.cardLarge} variant="h1" component="h2" gutterBottom>
                  <center>Welcome to Numbers Land</center>        
              </Typography>

              <Typography className = {styles.cardMain} variant="h4" component="h2" gutterBottom>
                  <center>This is a simple interface for finding more information about random numbers!</center>        
              </Typography>

              <Typography className = {styles.cardLight} variant="body1" component="h2" gutterBottom>
                  <center>To get started, click on any number below to get a random fact about that number!</center>        
              </Typography>

            </CardContent>
          </CardActionArea>

          <CardActions style={{justifyContent: 'center'}}>

            <Button component={Link} href="/" color="primary">Back to Home</Button>

          </CardActions>

      </Card>

        <p></p>

        <center>
          
        {Object.keys(allData).map((value) => (
            <Card
            key={value}
            onClick = {() => onclick(value)}
            >
              <Typography className = {styles.numbers} variant="h5" component="h5" gutterBottom>
              {value}
              </Typography>
 
            </Card>
        ))
        }
        </center>

      </div>
        
      </main>

    </div>
  )

}