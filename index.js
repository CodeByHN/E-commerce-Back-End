// import express from "express";

// const app = express();

// // 5050



//  app.get("/",(req, res)=>{
//     res.send("i am from web B9");
// });

//  app.get("/marks-cal",(req, res)=>{

//      console.log(req.query)
//      const{obtmarks, totalMarks } = req.query


//     // const obtMarks = 850;
//      // const totalMarks = 1100;
//      const percentage = (Number(obtmarks) / Number(totalMarks) )* 100; 
//      res.send(`the user obtained percentage is ${percentage.toFixed(4)}% `);
//  });

//  app.listen(5050,() => {
//      console.log("server is running");
//  });




import express from "express";
import cors from "cors"
import mongoose, { connect } from "mongoose";
import dotenv from "dotenv";
import Product from "./models/product.js";


const app = express();

dotenv.config();

app.use(cors());
app.use(express.json());

console.log(process.env.MONGO_URI)

const ConnectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Mongo DB Connected")
 } catch (err) {
  console.log(err);
 }
};

ConnectDb();



let products = [
  {
    id: 1,
    name: "Corsair HS45 Headphone",
    price: 4500,
    imageUrl: "https://techmatched.pk/wp-content/uploads/2024/05/4-13.png",
    desc: "A comfortable and high-quality gaming headset.",
  },
  {
    id: 2,
    name: "RTX 3060",
    price: 93000,
    imageUrl:
      "https://static.webx.pk/files/2603/Images/14-czone.com.pk-1540-12831-250122082031-2603-2261410-231124021614482.jpg",
    desc: "A powerful graphics card from nvidia.",
  },
];

app.get("/products", async (req, res) => {
  try{
    const productsFromDB = await Product.find( );
    res.status(200) .json( productsFromDB);
  } catch (err) {
    res.status(500) .json ("something went wrong")
  }
  
});

app.post("/products", async (req, res) => {
  const newProduct  = req.body;
  console.log(newProduct);
try{
const newDBProduct = new Product({
  id: newProduct.id,
  name: newProduct.name,
  price: newProduct. price,
  imageUrl: newProduct. imageUrl,
  decs: newProduct. decs,
});

await newDBProduct.save();
res.status(201). json(newProduct);

}
catch(err){
  console.log(err);
  res.status(500).json("something went wrong" )

}

});

app.put("/products/:id", async (req, res) =>{
   const {id} = req.params;
   const updateproduct= req.body;
   console.log(id);
   console.log(updateproduct);
   try {
    await Product.findOneAndDelete({id: id}, {...updateproduct });
    res.json("product updated");

   } catch (err) { 
    console.log(err)
      res.status(500).json({message: "server error" })
   }
    
});

app.delete("/products/:id", async (req, res)=>{
   const {id}= req.params;
   try{
    const deleteProduct = await Product.findOneAndDlete({id: id});
    if (deleteProduct) {
      return res . status(200).json("succesfully Deletec");
    } else {
       return res.status(404).json("Product Not Found");
    }
   } catch (err) {
    res.status(500).json("Something went worng")
   }
   
   
});

app.listen(5050, ()=>{
    console.log("my server is running")
});