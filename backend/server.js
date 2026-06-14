const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const Product = require("./models/Product");

//Create express server
const app = express();

//middleware 
const multer = require("multer");

//Middleware
app.use(cors());
//Middleware used to convert json data(string) to javascript object
app.use(express.json());

//Configure Storage
const storage = multer.diskStorage({

  destination: (req, file, cb) => {

    cb(null, "uploads");

  },

  filename: (req, file, cb) => {

    cb(

      null,

      Date.now() + "-" + file.originalname

    );

  },

});

// CREATE MULTER UPLOAD
const upload = multer({
  storage: storage,
});


// SERVE UPLOADS FOLDER
app.use(
  "/uploads",
  express.static("uploads")
);
// app.post("/products", async (req, res) => {

//   try {

//     const product = new Product(req.body);
//      console.log(req.body);

//     await product.save();

//     res.status(201).json(product);

//   } catch (error) {
//       console.log(error);
//     res.status(500).json({
//       message: error.message,
//     });

//   }
// });
const escapeRegex = (value) => {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};


app.post(

  "/products",

  upload.single("image"),

  async (req, res) => {

    try {

      const product =
        new Product({

          name: req.body.name,

          price: req.body.price,

          category:req.body.category,

          image: req.file.filename,

        });

      await product.save();

      res.status(201).json(product);

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }
});

// app.get("/products",async(req,res)=>{
//     try{
//         //Product is collection name
//         const products=await Product.find();
//         res.json(products);
//     }
//  catch (error){
//     res.status(500).json({
//         message:error.message,
//     })
// }

// })

app.get("/products", async (req, res) => {
    try {
        const { search, category, sort } = req.query;
        const filter = {};
        const sortOption = {};

        if (search) {
            filter.name = {
                $regex: escapeRegex(search),
                $options: "i",
            };
        }

        if (category && category !== "All") {
            filter.category = category;
        }

        if (sort === "lowToHigh") {
            sortOption.price = 1;
        }

        if (sort === "highToLow") {
            sortOption.price = -1;
        }

        const products = await Product.find(filter).sort(sortOption);

        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

mongoose.connect("mongodb://127.0.0.1:27017/MiniProject")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

app.get("/", (req, res) => {
  res.send("Backend Running");
});

const PORT = 5000;


//Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
