// const express = require('express');
// const app = express();
// const port = 3000;

import App from './app';

// app.listen(port, () => {
//     console.log(`Server is running`);
// });
const app = new App();

app.startServer();