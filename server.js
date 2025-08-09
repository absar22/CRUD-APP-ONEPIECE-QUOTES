const express = require('express')
const app = express()
const MongoClient = require('mongodb').MongoClient
require('dotenv').config();

// Make sure you place this before your CRUD handlers!
app.use(express.urlencoded({ extended: true }))
app.set('view engine', 'ejs')
app.use(express.static('public'))
app.use(express.json())

const connectionString = process.env.MONGODB_URI;




MongoClient.connect(connectionString).then(client => {
  console.log('Connected to Database');
  const db = client.db('star-wars-quotes');
  const quotesCollection = db.collection('quotes');

  app.get('/', (req, res) => {
    quotesCollection
      .find()
      .toArray()
      .then(results => {
        res.render('index.ejs', { quotes: results });
      })
      .catch(error => console.error(error));
  });

  app.post('/quotes', (req, res) => {
    quotesCollection
      .insertOne(req.body)
      .then(result => {
        res.redirect('/');
      })
      .catch(error => console.log(error));
  });

  app.put('/quotes', (req, res) => {
    quotesCollection
      .findOneAndUpdate(
        { name: 'Monkey D. Luffy' },
        {
          $set: {
            name: req.body.name,
            quote: req.body.quote,
          },
        },
        {
          upsert: true,
          returnDocument: 'after',
        }
      )
      .then(result => {
        res.json(result.value);  // Send updated document as JSON response
      })
      .catch(error => res.status(500).json({ error: error.message }));
  })

app.delete('/quotes', (req, res) => {
  quotesCollection
    .deleteOne({ name: req.body.name })
    .then(result => {
      if (result.deletedCount === 0) {
      
        return res.json({ message: 'No Garp quote to delete' });
      }
      res.json({ message: `Deleted Garp's quote` });
    })
    .catch(error => {
      console.error(error);
      res.status(500).json({ error: error.message });
    });
});



}).catch(error => {
  console.error('Failed to connect to database', error);
});

app.listen(3000, function () {
  console.log('listening on 3000')
})