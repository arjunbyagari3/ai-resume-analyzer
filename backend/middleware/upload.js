

import multer from 'multer';

// store file in memory (for pdf parsing)

const storage = multer.memoryStorage();



const upload = multer({ 
    storage,
    limits:{
        fileSize: 5 * 1024 * 1024 , // 5Mb limit
    }

});





export default upload;


