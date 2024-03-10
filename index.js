
const express = require('express')
var bodyParser = require('body-Parser')
const app = express()
const port = 3000
// function middlewar(req,res,next)
// {
//   console.log("inside middleware"+req.headers.counter)
//   next();
// }
// app.use(middlewar)
app.use(bodyParser.json())
function calcsum(counter){
    var sum=0;
    for( var i=0;i<=counter;i++)
    {
        sum=sum+i;
    }
    return sum;
}
// function multiply(counter)
// {
//   var mul=1;
//   for( var i=1;i<=counter;i++)
//     {
//         mul=mul*i;
//     }
//     return mul;
// }
app.get('/handleSum', (req, res) => {
    // var counter=req.query.counter;
    // console.log(req.headers);
    // console.log(req.body);
    var counter=req.query.counter;
    var answer=calcsum(counter);
    // var mulanswer=multiply(counter);
    var answerObject = {
      sum: answer 
      // mul: mulanswer
    }
      res.send(answerObject);  
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

// app.get('/', (req, res) => {
//   res.send(`<head>
//   <title>
//       Hello from html
//   </title>
// </head>
// <body>
//   <b>hi there</b>
// </body>`)
// })

