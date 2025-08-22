const mongoose = require('mongoose');

main().then(() => {
    console.log("database connected successfully");
})
.catch (err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/store');
}

const bookSchema = mongoose.Schema ({
    title : {
        type : String ,
        required : true ,
    },
    author :{
        type : String,
    },
    price : {
        type : Number ,
        min : [10 , "Price is too low for listing"]
    },
    discount : {
        type : Number ,
        default : 5 ,
    }
});

const book =mongoose.model("Book",bookSchema);

const book1= new book({title:"the don",author:"riyaz",price:5,});

book1.save()
.then((res)=>{
  console.log(res)
}).catch((err)=>{
  console.log(err.errors.price.properties.message);
});

// book.insertMany([
//     {
//       title: "The Silent River",
//       author: "Amit Sharma",
//       price: 250,
//       discount: 10
//     },
//     {
//       title: "Code with Mongoose",
//       author: "Riya Kapoor",
//       price: 499,
//     },
//     {
//       title: "Mystery of the Hills",
//       author: "John Doe",
//       price: 320
//     },
//     {
//       title: "Learning JavaScript",
//       author: "Sara Ali",
//       price: 150,
//       discount: 15
//     },
//     {
//       title: "The Lost City",
//       author: "David Warner",
//       price: 220
//     }
//   ]);