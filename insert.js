var mysql = require('mysql');

var con = mysql.createConnection({
    host:'sql5.freesqldatabase.com',
    user:'sql5799396',
    password: 'wG3M4iDZFb',
    database: 'sql5799396'
});

con.connect(function(err) {
    if (err) throw err;
    console.log('Connected!');
    var sql = "INSERT INTO Student(Student_ID, Student_FirstName, Student_LastName, Student_City, Student_Grade)VALUES(1, 'Riya', 'Kumar', 'Bangalore', '5')";
    con.query(sql, function(err, result){
        if(err) throw err;
        console.log('data inserted in database')
    });
});