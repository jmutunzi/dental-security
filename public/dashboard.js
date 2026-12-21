// DASHBOARD JAVASCRIPT (dashboard.js)
// Rubric: front end gets ALL data with fetch, through YOUR server, at least 3 fetch calls.
// Your 3 fetch calls: GET /products, POST /products, GET /vulnerabilities

// 1. FETCH CALL 1: load saved products
//    Write an async function (for example loadProducts) that:
//    - fetches '/products'
//    - turns the response into JSON
//    - shows each product name on the page in your products list
//    - returns the list so other functions can use it
// YOUR CODE HERE

// 2. FETCH CALL 2: add a product
//    Write an async function (for example addProduct) that runs when the form is submitted:
//    - stop the page from reloading (event.preventDefault())
//    - read the text from your input box
//    - fetch '/products' with method POST, a JSON body { productName: ... },
//      and the header 'content-type': 'application/json'
//      (look at the template's old Customers.js for this exact pattern)
//    - then reload the dashboard so the new product shows up
// YOUR CODE HERE

// 3. FETCH CALL 3: load vulnerabilities from your CISA route
//    Write an async function (for example loadVulnerabilities) that:
//    - fetches '/vulnerabilities'
//    - turns the response into JSON (this is a big list)
// YOUR CODE HERE

// 4. MATCH vulnerabilities to saved products
//    Keep only the vulnerabilities where vendorProject + product contains a saved product name.
//    Hint: use .filter() and .toLowerCase().includes()
// YOUR CODE HERE

// 5. FILL THE 3 STAT BOXES
//    - Relevant: how many matched
//    - Newly added: how many have dateAdded in the last 30 days
//    - Ransomware: how many have knownRansomwareCampaignUse equal to 'Known'
// YOUR CODE HERE

// 6. LIBRARY 1: Chart.js bar chart
//    Count matches for each saved product, then make a new Chart(...) on your canvas
//    with type 'bar', labels = product names, data = counts.
// YOUR CODE HERE

// 7. LIBRARY 2: the table (for example Grid.js)
//    Columns: CVE ID, Product, Date Added, Short Description.
//    Use your matched list as the data.
// YOUR CODE HERE

// 8. START EVERYTHING when the page loads
//    Hook your form to addProduct, then call a function that runs loadProducts,
//    loadVulnerabilities, matching, stat boxes, chart and table in order.
// YOUR CODE HERE
