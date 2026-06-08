import { type NextRequest } from "next/server";

export function GET (request: NextRequest) {
    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get('q')
    return new Response("Hello World, q="+query);
}
