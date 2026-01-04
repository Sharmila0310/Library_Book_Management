Library Book Management System

A simple Node.js + Express application to manage books in a library using CRUD operations and in-memory storage.

Features

Add, view, update, and delete books

Filter books by category or published year

Update available copies and category

Error handling for invalid updates, negative stock, and book not found

Book Schema
Field	Type
title	String
author	String
category	String
publishedYear	Number
availableCopies	Number
API Endpoints
Method	URL	Description
GET	/books	Get all books
GET	/books/category/:category	Get books by category
GET	/books/after/:year	Get books published after a year
POST	/books	Add new book(s)
PUT	/books/copies/:title	Increase/decrease book copies
PUT	/books/category/:title	Update book category
DELETE	/books/:title	Delete book if copies = 0
Installation
git clone <repo-url>
cd Library-Book-Management
npm install
node index.js

Testing

Use Postman or curl to test API endpoints

Send JSON body for POST/PUT requests
