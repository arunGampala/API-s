import express from "express";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
const port = 4000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));

app.get("/posts",(req,res) => {
    res.json(posts);
});
//get
app.get("/:id",(req,res)=>{
    const id = req.params.id;
    const resp = posts.find((post)=>post.id==id);
    res.json(resp);
});

//post
app.post("/newpost",(req,res) => {
    var idn = posts.length+1;
    var creP = {
        id:idn,
        title:req.body.title,
        content:req.body.content,
        author:req.body.author,
        date:new Date()
    };
    posts.push(creP);
    res.json(posts);
});
//patch
app.patch("/patch/:id", (req,res) => {
    var idd = req.params.id;
    var varIs = posts.find((post)=>post.id == idd);
    if(req.body.title)
    {
        varIs.title= req.body.title;
    }
    if(req.body.content)
    {
        varIs.content= req.body.content;
    }
    if(req.body.author)
    {
        varIs.author= req.body.author;
    }
    res.json(posts);

});
//delete
app.delete("/del/:id",(req,res) => {
    var idd = req.params.id;
    var varIs = posts.findIndex((post)=>post.id == idd);
    posts.splice(varIs,1);
    res.json(posts);
});

app.listen(port,()=>{
    console.log(`listening on port ${port}`);
});

var posts = [
    {
        id:1,
        title:"a",
        content:"aa",
        author:"aaa",
        date : new Date()
    },
    {
        id:2,
        title:"b",
        content:"bb",
        author:"bbb",
        date : new Date()
    },
    {
        id:3,
        title:"c",
        content:"cc",
        author:"ccc",
        date : new Date()
    }
];