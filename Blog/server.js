import express from "express";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
const port = 3000;
const aurl = "http://localhost:4000";

app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended:true}));

app.get("/",async(req,res) => {
    const response = await axios.get(`${aurl}/posts`);
    res.render("index.ejs",{posts:response.data});
});

app.get("/editp/:id",async (req,res)=>{
    const response = await axios.get(`${aurl}/${req.params.id}`);
    res.render("modify.ejs",{post:response.data,heading:"Edit Post"});
});
app.get("/new", (req,res) => {
    res.render("modify.ejs",{heading:"New Post"});
});

app.post("/newpost",async (req,res) =>{
    await axios.post(`${aurl}/newpost`,req.body);
    res.redirect("/");
});

app.post("/edit/:id",async (req,res) => {
    const resp = await axios.patch(`${aurl}/patch/${req.params.id}`,req.body);
    res.redirect("/");
});

app.get("/del/:id",async (req,res) => {
    await axios.delete(`${aurl}/del/${req.params.id}`);
    res.redirect("/");
});

app.listen(port,()=>{
    console.log(`listening on port ${port}`);
});
