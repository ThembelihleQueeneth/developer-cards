const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

app.set('view engine', 'ejs');
app.set('views', './views');

const port = 3000;

// middleware and static files
app.use(express.static('public'));

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

app.get('/', (req, res) => {
    const filePath = path.join(__dirname, 'public', 'devData.json');
    
    fs.readFile(filePath, 'utf-8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading data file');
        }
        
        const jsonData = JSON.parse(data);
        res.render('index', { data: jsonData });
    });
});
