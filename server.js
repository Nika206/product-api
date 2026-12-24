const express = require('express');
const app = express();

app.use(express.json());

let products = [
    { id: 1, name: "Wireless Mouse", price: 15000, category: "Electronics" },
    { id: 2, name: "Mechanical Keyboard", price: 45000, category: "Electronics" }
];

let nextId = 3;

app.get('/', (req, res) => {
    res.send('Product API is running smoothly!');
});

app.post('/products', (req, res) => {
    const { name, price, category } = req.body;
    if (!name || price === undefined) {
        return res.status(400).json({ error: "Please provide both 'name' and 'price'." });
    }
    const newProduct = { id: nextId++, name, price, category: category || "General" };
    products.push(newProduct);
    res.status(201).json({ message: "Product created successfully", data: newProduct });
});

app.get('/products', (req, res) => {
    res.status(200).json({ count: products.length, data: products });
});

app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).json({ error: "Product not found." });
    res.status(200).json({ data: product });
});

app.put('/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).json({ error: "Product not found." });
    const { name, price, category } = req.body;
    if (name !== undefined) product.name = name;
    if (price !== undefined) product.price = price;
    if (category !== undefined) product.category = category;
    res.status(200).json({ message: "Product updated successfully", data: product });
});

app.delete('/products/:id', (req, res) => {
    const index = products.findIndex(p => p.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: "Product not found." });
    const deletedProduct = products.splice(index, 1)[0];
    res.status(200).json({ message: "Product deleted successfully", data: deletedProduct });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});