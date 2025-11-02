import express from "express";
import axios from "axios";

const port = 3000;
const app = express();

app.use(express.static("public"));

app.get("/",async (req,res) => {
    try{
        const response = await axios.get("https://www.thecocktaildb.com/api/json/v1/1/random.php");
        console.log("done");
        let drinkn=response.data.drinks[0].strDrink;
        let drinki=response.data.drinks[0].strInstructions;
        res.render("index.ejs",{name:drinkn,inst:drinki});
    }
    catch(error)
    {
        console.error("error detected");
    }
    
});
app.listen(port,() => {
    console.log(`listening on port${port}`);
});

