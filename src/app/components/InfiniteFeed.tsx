"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Post = { id: string; title: string; body: string };

export default function InfiniteFeed() {
    const [items, setItems] = useState<Post[]>([]);
    const [cursor, setCursor] = useState<number | null>(0);
    const [loading, setLoading] = useState(false);
    const [done, setDone] = useState(false);
    const sentinelRef = useRef<HTMLDivElement | null>(null);

    const fetchPage = useCallback(async () => {
        if (loading || cursor === null) return;
        setLoading(true);
        const res = await fetch(`/api/posts?cursor=${cursor}`, { cache: "no-cache" });
        const json = (await res.json()) as { items: Post[]; nextCursor: number | null };
        setItems(prev => [...prev, ...json.items]);
        setCursor(json.nextCursor);
        setDone(json.nextCursor === null);
        setLoading(false);
    }, [cursor, loading]);

    // initial load
    useEffect(() => { fetchPage(); }, []); // eslint disabled in project scaffold

    // intersection observer to load more
    useEffect(() => {
        const node = sentinelRef.current;
        if (!node) return;

        const io = new IntersectionObserver(
            entries => {
                if (entries.some(e => e.isIntersecting)) fetchPage();
            },
            { root: null, rootMargin: "800px 0px", threshold: 0 }
        );

        io.observe(node);
        return () => io.disconnect();
    }, [fetchPage]);

    return (
        <div className="container section">
            <div className="panel">
                <h2 style={{ marginTop: 0 }}>Infinite Feed</h2>
                <p style={{ color: "var(--muted)", marginTop: 8 }}>
                    Scrolling near the bottom triggers new page fetches via <code>IntersectionObserver</code>.
                </p>

                <div className="feed" style={{ marginTop: 18 }}>
                    {items.map(p => (
                        <article className="card" key={p.id}>
                            <h3 style={{ margin: "0 0 6px 0" }}>{p.title}</h3>
                            <p style={{ margin: 0, color: "var(--muted)" }}>{p.body}</p>
                        </article>
                    ))}
                </div>

                {!done && (
                    <div className="sentinel" ref={sentinelRef}>
                        {loading ? <p style={{ color: "var(--muted)" }}>Loading…</p> : null}
                    </div>
                )}
                {done && <p style={{ color: "var(--muted)", marginTop: 12 }}>End reached.</p>}
            </div>
        </div>
    );
}
