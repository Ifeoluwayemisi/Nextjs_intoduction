import Info from "./info.tsx";

export default function Home() {
    return (
        <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
            <h1 className="text-2xl text-center md:text-6xl font-bold">Request Access</h1>

            <Info />
        </main>
    )
}