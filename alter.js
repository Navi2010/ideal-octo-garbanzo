var mysql = require("mysql");

var connection = mysql.createConnection({
    host:'sql5.freesqldatabase.com',
    user:'sql5799396',
    password:'wG3M4iDZFb',
    database:'sql5799396'
});
connection.connect((err) =>{
    if(err) throw err
    console.log("connected");
    var sql = 'ALTER TABLE Student ADD Student_Grade INT';
    connection.query(sql,function(err, result){
        if(err) throw err;
        console.log('Table Altered DB');
    });
});