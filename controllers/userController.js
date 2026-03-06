//SQL
const connection = require('../config/db');

//Get all users
exports.getAllStudent=(req,res)=>{
    connection.query('SELECT * FROM products', (err,rows,fields)=>{
        if(err) throw err;
            res.json(rows);
    });
};

//Create a new user
//CRUD - Create
exports.createStudent=(req,res)=>{
    const {pname,cat,scount,lcode,lupdate}=req.body;
    connection.query('INSERT INTO products (productName, category, stockCount, locationCode, lastUpdated) VALUES (?,?,?,?,?)',[pname,cat,scount,lcode,lupdate],(err,results)=>{
        if(err) throw err;
            res.json({message: 'Student created succesfully', userId:results.insertId});
    });
};
