import { NextResponse } from "next/server";

type Post = { id: string; title: string; body: string };

const TOTAL = 500;
const PAGE = 20;

// naive in-memory generator for demo
const store: Post[] = Array.from({ length: TOTAL }, (_, i) => ({
    id: String(i + 1),
    title: `Post #${i + 1}`,
    body:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet facilisis urna. " +
        "Praesent ac bibendum sapien, eget iaculis ipsum.",
}));

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const cursorParam = searchParams.get("cursor");
    const cursor = cursorParam ? parseInt(cursorParam, 10) : 0;

    const slice = store.slice(cursor, cursor + PAGE);
    const nextCursor = cursor + slice.length < TOTAL ? cursor + slice.length : null;

    return NextResponse.json({
        items: slice,
        nextCursor,
    });
}
