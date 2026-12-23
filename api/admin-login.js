module.exports=(req,res)=>{
let b=req.body||{};
let u=String(b.user||"").toLowerCase();
  let p=String(b.pass||"");
let ok=u==='admin'&& p=== process.env.ADMIN_PASSWORD;
res.status(200).json({ok:ok});
};
