import { Request } from 'express';
import fs from 'fs';
import path from 'path';
import multer, { diskStorage, FileFilterCallback } from 'multer';

// Need to confirm that the 'uploads' folder exists
console.log('Will check if folder exists');
const uploadFolder = path.join(__dirname, '..', '..', 'uploads');
if(!fs.existsSync(uploadFolder)) {
    console.log('Does not exist. Lets create it')
    fs.mkdirSync(uploadFolder);
} else {
    console.log('Already exists')
}

const storage = diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads');
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname);
    }
});

const fileFilter = (req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
    const validExtensions = ['jpg', 'jpeg', 'png']
    const extension = file.originalname.split('.').pop()?.toLowerCase();
    const isValid = validExtensions.includes(extension!);
    cb(null, isValid);
}

export const upload = multer({
    storage,
    fileFilter
})

export default upload;