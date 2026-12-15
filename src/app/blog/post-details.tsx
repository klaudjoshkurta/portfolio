import Image from "next/image";

export function Cover({ cover, coverAlt, thumbnail = false }: { cover: string | null; coverAlt: string; thumbnail?: boolean }) {
    return cover && (
        <Image src={cover} alt={coverAlt} width={1600} height={900}
            sizes={thumbnail ? "320px" : "(max-width: 888px) calc(100vw - 48px), 840px"}
            className={thumbnail ? "h-auto w-full rounded-[14px]" : "h-auto w-full rounded-2xl sm:rounded-3xl"} />
    );
}

export function PostDate({ date }: { date: string }) {
    return (
        <time dateTime={date} className="font-mono text-sm opacity-75">
            {new Date(date).toLocaleDateString("en-GB", { dateStyle: "long", timeZone: "UTC" })}
        </time>
    );
}
