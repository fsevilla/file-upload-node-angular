import { Router } from 'express';
import { upload } from './../middlewares/upload';
const router = Router();

router.get('', (req, res) => {
    res.send('api works');
});

router.post('/upload', upload.single('image'), (req, res) => {
    res.send();
});

export default router;