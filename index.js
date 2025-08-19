import express, { json } from "express"
const port = process.env.PORT || 3000;
const app=express()

app.use(express.json())
app.get("/",(req,res)=>{
    res.send("Hello welcome to the fruit shop")
})
app.use('/images', express.static('images'))
const products=[
        {id:1,name:'Apple',price:200,quantity:'1kg',image:'/images/apple.png',width: 30, height: 40 },
        {id:2,name:'orange',price:80,quantity:'1kg',image:'/images/orange.png',width: 40, height: 50 },
        {id:3,name:'Watermelon',price:100,quantity:'1',image:'/images/watermelon.png',width: 40, height: 50 },
        {id:4,name:'grapes',price:90,quantity:'1kg',image:'/images/grapes.png',width: 30, height: 40 },
        {id:5,name:'Cherry',price:300,quantity:'1kg',image:'/images/cherry.png',width: 30, height: 40 },
        {id:6,name:'Mango',price:100,quantity:'2kg',image:'/images/mongo.png',width: 40, height: 50 }
    ]

//get all products 
app.get('/products',(req,res)=>{
    let html = `
    <h1>Here are the fruits</h1>
    <div> 
    `;
    products.forEach(p =>{
        html += `
        <div>
            <h2>${p.name}</h2>
            <p>Price: ${p.price}</p>
            <p>Quantity: ${p.quantity}</p>
            <img src="${p.image}" alt="${p.name}">
        </div>`;
    })
    html += `
    </div>
    `;
    res.send(html).status(200);
})
//get single product
app.get('/products/:id',(req,res)=>{
    const {id}=req.params
    
    const product=products.find(p=>p.id===Number(req.params.id))
    let html = `
    <div>
        <h1>${product.name}</h1>
        <p>Price: ${product.price}</p>
        <p>Quantity: ${product.quantity}</p>
        <img src="${product.image}" alt="${product.name}">
    </div>`;
    if(!product){
        html = `<h1>Product not found</h1>`;
    }
    res.send(html).status(200);
})

//create product
/*app.post('/api/products',(req,res)=>{
    const newproduct=req.body
      newproduct .id=Date.now(),
    res.status(201).json(newproduct)
})*/

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});