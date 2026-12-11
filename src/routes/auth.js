const router=require('express').Router();
const bcrypt=require('bcryptjs');
const db=require('../database');
const {requireAuth}=require('../middleware/auth');
const publicUser=u=>({id:u.id,name:u.name,email:u.email,phone:u.phone,role:u.role});
router.get('/me',(req,res)=>res.json({user:req.session.user||null}));
router.post('/register',(req,res)=>{
 const {name,email,password,phone}=req.body;
 if(!name||!email||!password) return res.status(400).json({error:'Name, email and password are required.'});
 if(!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({error:'Enter a valid email address.'});
 if(password.length<8) return res.status(400).json({error:'Password must contain at least 8 characters.'});
 try{const info=db.prepare('INSERT INTO users(name,email,password,phone,role) VALUES(?,?,?,?,?)').run(name.trim(),email.toLowerCase().trim(),bcrypt.hashSync(password,10),phone||null,'customer');
 const user=publicUser(db.prepare('SELECT * FROM users WHERE id=?').get(info.lastInsertRowid)); req.session.user=user; res.status(201).json({user});}
 catch(e){if(e.code==='SQLITE_CONSTRAINT_UNIQUE') return res.status(409).json({error:'An account with this email already exists.'}); throw e;}
});
router.post('/login',(req,res)=>{const {email,password}=req.body;const u=db.prepare('SELECT * FROM users WHERE email=?').get((email||'').toLowerCase().trim());if(!u||!bcrypt.compareSync(password||'',u.password))return res.status(401).json({error:'Incorrect email or password.'});req.session.user=publicUser(u);res.json({user:req.session.user});});
router.post('/logout',requireAuth,(req,res)=>req.session.destroy(()=>res.json({message:'Logged out successfully.'})));
module.exports=router;
