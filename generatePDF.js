

doc.pipe(fs.createWriteStream('output.pdf'));

doc
    .fontSize(25)
    .text('GoldDigger Investment Summary',100,80);

doc
    .moveDown()
    .fontSize(16)
    .text('Inestor:Walter Whtie')
    .text('')
