import qr from 'qr-image';
import fs from 'fs';

// const qr = require("qr-image");
// const fs = require('fs');

// qr.image('https://www.youtube.com/watch?v=e74-tOTSnmQ&list=RDNGPXAvU8OVE&index=2', { type: 'png' })
//   .pipe(fs.createWriteStream('qrcode.png'));   


const stream = qr.image("https://www.youtube.com/watch?v=ZXDwRgxGJWo", {
    type: "png"
});

const writerStream = fs.createWriteStream('qr.png');

stream.on('data', chunk => {
    writerStream.write(chunk);
});

stream.on('end', ()=> {
    console.log('Qr generé avec succée !');
    writerStream.end();
});

stream.on('error', (error)=> {
    console.log("Une erreur s'est produit !", error);
});
