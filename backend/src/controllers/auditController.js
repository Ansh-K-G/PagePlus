import { performAudit } from "../services/auditService.js";

export async function audit(req,res){
    
    try{
        const {url} = req.body;
        if(!url){
            return res.status(400).json({
                message:"URL is required"
            });
        }

        console.log("performing audit")
        const result = await performAudit(url);
        console.log("Audit performed")

        res.status(200).json({
            success:true,
            data:result
        });
        console.log("Response sent")
        

    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
}