const express = require('express');
const app = express();

const PORT = 3000;
app.use(express.json());

// test routes
app.get('/Library_API', (req, res) => {
    res.send('GET working');
});

app.put('/Library_API', (req, res) => {
    res.send('PUT working');
});

app.delete('/Library_API', (req, res) => {
    res.send('DELETE working');
});

// library routes
const bookRoutes = require('./bookRoutes');
app.use('/books', bookRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
