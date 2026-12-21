const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');

const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) => {
  res.sendFile('public/Customers.html', { root: __dirname });
});


app.get('/products', async (req, res) => {
  console.log('Attempting to get all Products');

  const { data, error } = await supabase.from('products').select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve your data',
    });
  } else {
    console.log(`Recieved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.post('/products', async (req, res) => {
  console.log('Attempting to add Product');
  console.log(`Request: ${JSON.stringify(req.body)}`);

  const productName = req.body.productName;

 
  const { data, error } = await supabase
    .from('products')
    .insert([
      {
        product_name: productName,
      },
    ])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to save your data',
    });
  } else {
    console.log(`Saved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.get('/vulnerabilities', async (req, res) => {
  console.log('Attempting to get vulnerabilities from CISA');

  try {
    const response = await fetch(
      'https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json'
    );

    if (!response.ok) {
      throw new Error('Failed to retrieve CISA data');
    }

    const cisaData = await response.json();

    res.json(cisaData.vulnerabilities);

  } catch (error) {
    console.log(`Error: ${error.message}`);

    res.status(500).json({
      message: 'An error occurred when attempting to retrieve vulnerabilities',
    });
  }
});

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});