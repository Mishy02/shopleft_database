import mysql from 'mysql2/promise';
import express from 'express';

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'shopleft_database'
});

const app = express();
app.listen(3000, () => {
    console.log('http://localhost:3000');
})

async function getAllUsers() {
    const [rows] = await pool.query('SELECT * FROM users');
    console.log('All Users:', rows);
    return rows;
}

async function getAllProducts() {
    const [rows] = await pool.query('SELECT * FROM products');
    console.log('All Products:', rows);
    return rows;
}

async function deleteProduct(productCode) {
    const [result] = await pool.query(
        'DELETE FROM products WHERE product_code = ?',
        [productCode]
    );
    console.log(`Deleted ${productCode}:`, result);
    return result;
}

async function insertProduct(code, name, price, quantity) {
    const [result] = await pool.query(
        'INSERT INTO products VALUES (?, ?, ?, ?)',
        [code, name, price, quantity]
    );
    console.log('Inserted product:', result);
    return result;
}

async function updateProduct(productCode, newName, newPrice, newQuantity) {
    const [result] = await pool.query(
        'UPDATE products SET product_name = ?, product_price = ?, product_quantity = ? WHERE product_code = ?',
        [newName, newPrice, newQuantity, productCode]
    );
    console.log(`Updated ${productCode}:`, result);
    return result;
}

async function main() {
    console.log('Starting SHOPLEFT database operations...');
    
    await getAllUsers();
    await getAllProducts();
    
    await deleteProduct('baro1');
    await insertProduct('pizz1', 'Pizza', 89.99, 25);
    await updateProduct('hand1', 'Handy Andy Pro', 24.99, 8);
    
    await getAllProducts();
    
    await pool.end();
    console.log('Done!');
}

main();