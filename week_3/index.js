const express = require ('express');


const app = express()
const port = 3000

app.use(express.json());


const book = [
   {
    "id": 1,
    "Title": "HarryPorter"
   
},
{
    "Id": 2,
    "title":"Lord of the ring"
    
}

];
app.get('/',(req,res)=>{
    res.send('hello world');


});

app.get('/api/book',(req,res)=>{
    res.json(book);

});
app.post('/api/book',(req,res)=>{
const newBook= req.body;
book.push(newBook);
res.send('added newBook');
});


app.listen(port,()=>{
    console.log(`my server is running http://localhost:${port}`);
});
