const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, "public")));


// app.get("/", function(req, res){
//     res.render("index");
// })
app.get("/", function(req, res){
    fs.readdir(`./files`, function(err, files){
        // console.log(files);
        res.render("index", {files: files});
    })
})

// create a file 
app.post("/create", function(req, res){
    fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`, req.body.details ,function(err){
        // console.log(files);
        res.redirect("/");
    })
})


// Read more button 
app.get("/file/:filename", function(req, res){
    fs.readFile(`./files/${req.params.filename}`, "utf-8",function(err, filedata){
        // console.log(filedata);
        res.render('show', {filename: req.params.filename, filedata:filedata});
    })
})

// delete 
app.get("/delete/:filename", function(req, res){
    fs.unlink(`./files/${req.params.filename}`,function(err){
        // console.log(filename);
        res.redirect('/');
      
    })
})

// edit name file show
app.get("/edit/:filename", function(req, res){
        res.render('edit', {filename: req.params.filename} );
      
})

// edit submit name through foam
app.post("/edit", function(req, res){
    fs.rename(`./files/${req.body.Previous}`, `./files/${req.body.New}` , function(err){
        res.redirect("/");
    })

    // console.log(req.body);
       
      
})


app.listen(3000);
