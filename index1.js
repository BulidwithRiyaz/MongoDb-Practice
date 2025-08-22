// const mongoose = require('mongoose');

// main().then(() => {
//     console.log("database connected successfully");
// })
// .catch (err => console.log(err));

// async function main() {
//     await mongoose.connect('mongodb://127.0.0.1:27017/CodePractice');
// }


// const studentSchema = new mongoose.Schema({
//     name : String ,
//     age :  Number,
//     marks : Number,
//     section : String,
// }) ;

// const Student = mongoose.model("Student",studentSchema);

// // Student.deleteMany({section:"D"}).then((res)=>{
// //     console.log(res);
// // }).catch((err)=>{
// //     console.log(err)
// // });

// // Student.insertMany([
// //     {name:"Jhon",age:21,marks:63,section:"D"},
// //     {name:"Calsey",age:20,marks:95,section:"A"},
// //     {name:"Don",age:24,marks:65,section:"C"},
// //     {name:"Rony",age:23,marks:87,section:"B"},

// // ] ).then((res) => {
// //     console.log(res);
// // }).catch((err)=>{
// //     console.log(err);
// // })


// // Student.updateMany({section:"B"},{marks:84}).then((res)=>console.log(res));


// // Student.findById("68a857d44906f2e334dc5e87").then((res)=> console.log(res));

// // Student.find({marks : {$gt : 75}}).then((res) => {
// //     let Students =res;
// //     for(let student of Students){
// //         console.log(student.marks);
// //     }
// // }).catch((err) => { console.log(err)});

// // Student.insertMany([
// //     {name:"Bob",age:25,marks:85,section:"B"},
// //     {name:"Adam",age:20,marks:77,section:"C"},
// //     {name:"Donald",age:25,marks:65,section:"D"},
// //     {name:"Rock",age:25,marks:87,section:"B"},

// // ] ).then((res) => {
// //     console.log(res);
// // }).catch((err)=>{
// //     console.log(err);
// // })




// // const student1 = new Student({ 
// //     name : "Riyaz",
// //     age : 21,
// //     marks :98,
// //     section : "A",
// // });
// // student1.save();