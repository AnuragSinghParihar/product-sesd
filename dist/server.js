"use strict";
// const express = require('express');
// const app = express();
// const port = 3000;
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
// app.listen(port, () => {
//     console.log(`Server is running`);
// });
const app = new app_1.default();
app.startServer();
