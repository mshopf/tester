import { type NextRequest } from "next/server";
import { z } from "zod";

const ApiTestGetSchema = z.string().min(1).max(100);
type ApiTestGet = z.infer<typeof ApiTestGetSchema>;


export function GET (request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const q = searchParams.get('q');
    const query: ApiTestGet = ApiTestGetSchema.parse(q);
    return new Response("Hello World, q="+query);
}
