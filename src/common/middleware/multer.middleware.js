import multer from "multer";
import path from "path"

const storage=multer.diskStorage({
    destination:(_req,_file,cb)=>{
        cb(null,'public/uploads')
    },
    filename:(_req,file,cb)=>{
        const uniqueSuffix=Date.now()+'-'+Math.round(Math.random()*1E9);
        const ext=path.extname(file.originalname)
        cb(null,file.fieldname+''+uniqueSuffix+ext)
    }
})
const fileFilter=(req,file,cb)=>{
    const allowed=['image/png','image/jpeg','image/jpg','application/pdf']
    if(allowed.includes(file.mimetype)){
        cb(null,true)
    }
    else{
        cb(new Error("File typenot supported"),false)
    }
}

export const upload=multer({
    storage,
    limits:{fileSize:5*1024*1024},
    fileFilter:fileFilter
})