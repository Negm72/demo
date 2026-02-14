const fs=require("fs"); // 
const os=require("os");
const clac=require('./clac');
const bcrypt=require('bcrypt');
const email=require("email-validator");
let name="iti";
console.log(clac.multi(1,2));
// document.createElement("div");
// div.textContnent="iti";
bcrypt.hash("negm",10,function(err,data)
{
    if(err)
    {
        console.log(err)
    }
    else
        console.log(data);
})

const http=require('http');
const users = [ { id: 1, name: "Alice", email: "alice@example.com", role: "admin" }, { id: 2, name: "Bob", email: "bob@example.com", role: "editor" }, { id: 3, name: "Charlie", email: "charlie@example.com"}]
const server=http.createServer(function(req,res)
{
    let arr=req.url.split("/");
    if(req.url=="/users")
    {
    res.write(JSON.stringify(users));
res.end();
    }
    else if(arr.length==3&&arr[1]=="users")
    {
        let index=arr[2];
        console.log(index);
        if(index>users.length)
        {
            res.write('not found')
        }
        else
        res.write(JSON.stringify(users[index-1]));
        res.end();
    }
    else if(req.url=="/prodcuts")
    {
        res.write("products");
        res.end();
    }
    else if(req.url=="/home")
    {
        fs.readFile('./index.html','utf-8',function(err,data)
    {
        console.log(data)
        res.write(data);
        res.end();
    })
    }
    else res.write("Not Found")
})

server.listen(5050,function()
{
    console.log("my app is read to listen");
})