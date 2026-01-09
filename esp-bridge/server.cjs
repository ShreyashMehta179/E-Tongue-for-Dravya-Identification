const express = require("express");
const cors = require("cors");
const { SerialPort, ReadlineParser } = require("serialport");

const app = express();
app.use(cors());

// change to your Arduino COM port
const portName = "COM5";

const port = new SerialPort({
  path: portName,
  baudRate: 9600
});

const parser = port.pipe(new ReadlineParser({ delimiter: "\n" }));

let latest = { ph: 0, tds: 0, turbidity: 0 };

parser.on("data", line => {
  try {
    latest = JSON.parse(line);
    console.log(latest);
  } catch {}
});

app.get("/data", (req,res)=> res.json(latest));

app.listen(5001, ()=> console.log("API running → http://localhost:5001/data"));
