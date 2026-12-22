module.exports=(req,res)=>{
let b=req.body||{};
let u=String(b.user||"").toLowerCase();
  let p=String(b.pass||"");
let ok=u===String(process.env.ADMIN_USER||"").toLowerCase()&&p===process.env.ADMIN_PASS;
res.status(200).json({ok:ok});
};
