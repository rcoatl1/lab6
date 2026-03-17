const express = require('express'), app = express();
const nedb = require("nedb-promises"), db = nedb.create('mydb.json1');

app.use(express.static('public'));
app.use(express.json());


app.get("/data", async(req,res)=> {
    const query = req.query.q
    ? JSON.parse(decodeURIComponent(req.query.q))
    :{};
    const docs = await db.find(query);
    res.json(docs);
});


app.post("/data", async(req,res)=>{
    const doc = await db.insert(req.body);
    res.json(doc);
})


app.patch("/data/:id", async (req,res)=>{
    const id = req.params.id;
    await db.update(
        {_id: id},
        {$set: req.body},
        {});

    const updateDoc = await db.findOne({_id: id});
    res.json(updateDoc)
});

app.put("/data/:id", async(req,res)=> {
    const id = req.params.id;
    await db.update(
        {_id: id},
        req.body,
        {});
    const replaceDoc = await db.findOne({_id: id});
    res.json(replaceDoc);
});

app.delete("/data/:id", async(req,res)=> {
    const id = req.params.id;
    await db.remove({_id: id});
    res.json({ success: true});
});



app.listen(3000, ()=>{
    console.log("Running at http://localhost:3000");
});