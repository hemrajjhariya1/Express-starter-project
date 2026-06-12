const express = require('express');

const ServerConfig = require('./config/serverConfig');

const app = express(); // express dependacy ka object banaya hai jise App name diye jisko kisi PORT par host karna hai

app.listen(ServerConfig.PORT, () => {

    console.log(`Server started at port ${ServerConfig.PORT}....`);
    // console.log(process.env.PORT); // for learning purpose 
});

