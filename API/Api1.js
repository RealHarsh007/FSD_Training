const express =require('express');
const app=express();

//middleware to parse JSON request bodies
app.use(express.json());

let users=[
    {
        id:1,
        name:'John Doe',
        email:'  jones@exple.com' },
        {
            id:2,
            name:'Jane Smith',
            email:'jane@exple.com' }
];

//get retrieve all users

app.get('/users',(req,res)=>{
    res.json(users);
}   );
//get retrieve a specific user by id        
app.get('/users/:id',(req,res)=>{
    const userId=parseInt(req.params.id);
    const user=users.find(u=>u.id===userId); 
    if(user){
        res.json(user);
    }else{
        res.status(404).json({message:"User not found"});
    }
});

//create a new user 
app.post('/users',(req,res)=>{
    const newUser={
        id:users.length+1,
        name:req.body.name,
        email:req.body.email
    };
    users.push(newUser);
    res.status(201).json(newUser);
});
//start the server
const PORT =3000;       
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});     
