import express, {Express, Request, Response} from 'express';
import { routeSchema } from '../route.types';
import { scrapeIngestion } from '../scraper/scraper';

const app: Express = express();

app.use(express.json());

app.post("/api/review", async (req: Request, res: Response) => {
    try{
        const parsedBody = routeSchema.safeParse(req.body);
        if(!parsedBody.success){
            return res.status(400).json({ message: "Invalid request body" });
        }

        const {link} = parsedBody.data;
        const ingestionCall = await scrapeIngestion(link);


    }catch(err){
        console.error(err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
    
});

export default app;