import express, { Request, Response, NextFunction } from 'express';
import { errorHandling } from './middlewares/error-handling';
import { knex } from './database/knex';
import { routes } from './routes/index';


const app = express();
app.use(express.json());
app.use(routes);
const port = 3333;


// get test
app.get('/', (request: Request, response: Response) => {
    return response.json({ message: "Hello World!" });
})



app.use(errorHandling);

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
