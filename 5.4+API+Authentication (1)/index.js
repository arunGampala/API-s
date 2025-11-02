import express from "express";
import axios from "axios";

const app = express();
const port = 3000;
const API_URL = "https://secrets-api.appbrewery.com/";

//TODO 1: Fill in your values for the 3 types of auth.
const yourUsername = "gampala";
const yourPassword = "arunG123";
const yourAPIKey = "ace5ac35-4cf8-406f-9d22-57288cc044b3";
const yourBearerToken = "1cbf9315-a556-4767-8da2-f11336075e8d";

app.get("/", (req, res) => {
  res.render("index.ejs", { content: "API Response." });
});

app.get("/noAuth", async (req, res) => {
  try{
    const response = await axios.get(API_URL+"random");
    console.log(response.data);
    res.render("index.ejs",{content:JSON.stringify(response.data)});
    console.log("done");
  }
  catch(error)
  {
    console.error("error");
  }
  //TODO 2: Use axios to hit up the /random endpoint
  //The data you get back should be sent to the ejs file as "content"
  //Hint: make sure you use JSON.stringify to turn the JS object from axios into a string.
});

app.get("/basicAuth", async (req, res) => {
  try{
    const response = await axios.get(API_URL+"all?page=2",
      {auth:{
        username: yourUsername,
        password : yourPassword
      }
      });
      res.render("index.ejs",{content : JSON.stringify(response.data)});
  }
  catch(error)
  {
    console.error("error");
  }


  //TODO 3: Write your code here to hit up the /all endpoint
  //Specify that you only want the secrets from page 2
  //HINT: This is how you can use axios to do basic auth:
  // https://stackoverflow.com/a/74632908
  /*
   axios.get(URL, {
      auth: {
        username: "abc",
        password: "123",
      },
    });
  */
});

app.get("/apiKey", async (req, res) => {

  try{
    const response = await axios.get(API_URL+"filter",{params : {score : 5,apiKey : yourAPIKey}});
    res.render("index.ejs",{content:JSON.stringify(response.data)});
  }
  catch(error)
  {
    console.error("error api");
  }
  //TODO 4: Write your code here to hit up the /filter endpoint
  //Filter for all secrets with an embarassment score of 5 or greater
  //HINT: You need to provide a query parameter of apiKey in the request.
});

app.get("/bearerToken",async (req, res) => {

  try{
    const response = await axios.get(API_URL+"secrets/42",{
      headers :  {
        Authorization : "bearer " + yourBearerToken
      }
      
    });
    res.render("index.ejs",{content:JSON.stringify(response.data)}); 
  }
  catch(error)
  {
    console.error("failed");
  }


  //TODO 5: Write your code here to hit up the /secrets/{id} endpoint
  //and get the secret with id of 42
  //HINT: This is how you can use axios to do bearer token auth:
  // https://stackoverflow.com/a/52645402
  /*
  axios.get(URL, {
    headers: { 
      Authorization: `Bearer <YOUR TOKEN HERE>` 
    },
  });
  */
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
