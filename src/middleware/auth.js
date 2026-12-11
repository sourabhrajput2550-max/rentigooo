function requireAuth(req,res,next){ if(!req.session.user) return res.status(401).json({error:'Please log in to continue.'}); next(); }
function requireRole(...roles){ return (req,res,next)=>{ if(!req.session.user) return res.status(401).json({error:'Please log in.'}); if(!roles.includes(req.session.user.role)) return res.status(403).json({error:'You do not have permission to perform this action.'}); next(); }; }
function apiError(err,req,res,next){ console.error(err); if(res.headersSent) return next(err); res.status(500).json({error:'An unexpected server error occurred.'}); }
module.exports={requireAuth,requireRole,apiError};
