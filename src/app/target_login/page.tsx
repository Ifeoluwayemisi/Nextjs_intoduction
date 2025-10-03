import LoginPage from "./info.tsx";

export default function Home() {
    return (
        <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
            <h1 className="text-2xl md:text-6xl font-bold">Welcome back! Login</h1>

            <LoginPage />
        </main>
    )
}